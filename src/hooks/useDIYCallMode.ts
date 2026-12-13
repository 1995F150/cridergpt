import { useCallback, useEffect, useRef, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export type TranscriptEntry = { speaker: 'user' | 'ai'; text: string; timestamp: Date };

const SILENCE_MS = 900;
const RMS_THRESHOLD = 0.012;
const MIN_SPEECH_MS = 400;

export function useDIYCallMode() {
  const { toast } = useToast();
  const [isCallActive, setIsCallActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [showCC, setShowCC] = useState(true);
  const [transcripts, setTranscripts] = useState<TranscriptEntry[]>([]);
  const [micError, setMicError] = useState<string | null>(null);
  const sessionRef = useRef<AbortController | null>(null);
  const busyRef = useRef(false);
  const playingRef = useRef<HTMLAudioElement | null>(null);
  const volumeRef = useRef(1);

  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const speechStartRef = useRef<number>(0);
  const lastVoiceAtRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const isSpeakingRef = useRef(false);
  const aiPlayingRef = useRef(false);
  const mutedRef = useRef(false);
  const activeRef = useRef(false);
  const audioQueueRef = useRef<HTMLAudioElement[]>([]);
  const timerRef = useRef<number | null>(null);
  const historyRef = useRef<{ role: 'user' | 'assistant'; content: string }[]>([]);

  const addTranscript = (e: TranscriptEntry) => setTranscripts((p) => [...p, e]);

  const blobToBase64 = (blob: Blob) => new Promise<string>((res, rej) => {
    const r = new FileReader();
    r.onloadend = () => {
      const s = (r.result as string).split(',')[1] || '';
      res(s);
    };
    r.onerror = rej;
    r.readAsDataURL(blob);
  });

  const playNext = useCallback(() => {
    const next = audioQueueRef.current.shift();
    if (!next) {
      playingRef.current = null;
      aiPlayingRef.current = false;
      setAiSpeaking(false);
      return;
    }
    aiPlayingRef.current = true;
    setAiSpeaking(true);
    playingRef.current = next;
    next.volume = volumeRef.current;
    const advance = () => {
      if (playingRef.current === next) playNext();
    };
    next.onended = advance;
    next.onerror = advance;
    next.play().catch(advance);
  }, []);

  const handleUtterance = useCallback(async (blob: Blob) => {
    const session = sessionRef.current;
    if (!session || busyRef.current || mutedRef.current) return;
    busyRef.current = true;
    try {
      const audio = await blobToBase64(blob);
      const { data, error } = await supabase.functions.invoke('cridergpt-ubuntu-api', {
        body: { action: 'call', model: 'andromeda-3.0-360m-100', audio, history: historyRef.current },
      });
      if (session.signal.aborted) return;
      const turn = data?.data;
      if (error || !data?.ok || !turn) {
        throw new Error(data?.error || turn?.error?.message || 'Native Call Mode is unavailable.');
      }
      if (turn.status === 'silence') return;
      addTranscript({ speaker: 'user', text: turn.transcript, timestamp: new Date() });
      addTranscript({ speaker: 'ai', text: turn.response, timestamp: new Date() });
      historyRef.current = turn.history;
      if (turn.status !== 'completed') throw new Error(turn.error || 'Speech is unavailable. Read the reply in captions.');
      for (const part of turn.audio_parts) {
        audioQueueRef.current.push(new Audio(`data:audio/wav;base64,${part.audio}`));
      }
      playNext();
    } catch (error) {
      if (!session.signal.aborted) {
        toast({ title: 'Call error', description: (error as Error).message, variant: 'destructive' });
      }
    } finally {
      if (!session.signal.aborted) busyRef.current = false;
    }
  }, [playNext, toast]);

  const finalizeUtterance = useCallback(() => {
    const rec = recorderRef.current;
    if (!rec || rec.state === 'inactive') return;
    rec.stop();
  }, []);

  const startRecorderCycle = useCallback(() => {
    if (!streamRef.current || !activeRef.current || recorderRef.current?.state === 'recording') return;
    const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
      ? 'audio/webm;codecs=opus'
      : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : 'audio/webm');
    const rec = new MediaRecorder(streamRef.current, { mimeType: mime });
    const chunks: Blob[] = [];
    const session = sessionRef.current;
    rec.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
    rec.onstop = async () => {
      if (session?.signal.aborted || !activeRef.current) return;
      const blob = new Blob(chunks, { type: rec.mimeType });
      if (blob.size > 2000) await handleUtterance(blob);
    };
    recorderRef.current = rec;
    rec.start();
  }, [handleUtterance]);

  const monitorLoop = useCallback(() => {
    const analyser = analyserRef.current;
    if (!analyser || !activeRef.current) return;
    const buf = new Float32Array(analyser.fftSize);
    analyser.getFloatTimeDomainData(buf);
    let sum = 0;
    for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
    const rms = Math.sqrt(sum / buf.length);
    const now = performance.now();

    if (!aiPlayingRef.current && !busyRef.current && !mutedRef.current) {
      if (rms > RMS_THRESHOLD) {
        if (!isSpeakingRef.current) {
          isSpeakingRef.current = true;
          speechStartRef.current = now;
          startRecorderCycle();
        }
        lastVoiceAtRef.current = now;
        if (now - speechStartRef.current > 15_000) {
          isSpeakingRef.current = false;
          finalizeUtterance();
        }
      } else if (isSpeakingRef.current) {
        if (now - lastVoiceAtRef.current > SILENCE_MS &&
            now - speechStartRef.current > MIN_SPEECH_MS) {
          isSpeakingRef.current = false;
          finalizeUtterance();
        }
      }
    }
    rafRef.current = requestAnimationFrame(monitorLoop);
  }, [finalizeUtterance, startRecorderCycle]);

  const startCall = useCallback(async () => {
    if (sessionRef.current) return;
    const session = new AbortController();
    sessionRef.current = session;
    historyRef.current = [];
    mutedRef.current = false;
    setIsMuted(false);
    setTranscripts([]);
    setIsConnecting(true);
    setMicError(null);
    try {
      const { data, error } = await supabase.functions.invoke('cridergpt-ubuntu-api', {
        body: { action: 'models' },
      });
      if (session.signal.aborted) return;
      if (error || !data?.ok) {
        throw new Error('Sign in with an administrator account to use native Call Mode.');
      }
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        throw new Error('This browser does not support microphone recording here.');
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      if (session.signal.aborted) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      streamRef.current = stream;
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      src.connect(analyser);
      analyserRef.current = analyser;

      activeRef.current = true;
      setIsCallActive(true);
      setCallDuration(0);
      timerRef.current = window.setInterval(() => setCallDuration((d) => d + 1), 1000);

      rafRef.current = requestAnimationFrame(monitorLoop);

    } catch (e) {
      if (session.signal.aborted) return;
      sessionRef.current = null;
      streamRef.current?.getTracks().forEach(track => track.stop());
      void audioCtxRef.current?.close().catch(() => {});
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      setMicError((e as Error).message || 'Microphone error');
      activeRef.current = false;
      setIsCallActive(false);
    } finally {
      if (!session.signal.aborted) setIsConnecting(false);
    }
  }, [monitorLoop]);

  const endCall = useCallback(() => {
    sessionRef.current?.abort();
    sessionRef.current = null;
    busyRef.current = false;
    isSpeakingRef.current = false;
    playingRef.current?.pause();
    if (playingRef.current) {
      playingRef.current.onended = null;
      playingRef.current.onerror = null;
      playingRef.current = null;
    }
    setIsConnecting(false);
    activeRef.current = false;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try { recorderRef.current.stop(); } catch (_) {}
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    audioCtxRef.current?.close().catch(() => {});
    audioQueueRef.current.forEach((a) => { try { a.pause(); } catch (_) {} });
    audioQueueRef.current = [];
    aiPlayingRef.current = false;
    setAiSpeaking(false);
    setIsCallActive(false);
  }, []);

  const toggleMute = useCallback(() => {
    const muted = !mutedRef.current;
    mutedRef.current = muted;
    setIsMuted(muted);
    streamRef.current?.getAudioTracks().forEach(track => { track.enabled = !muted; });
    if (muted) {
      isSpeakingRef.current = false;
      finalizeUtterance();
    }
  }, [finalizeUtterance]);
  const adjustVolume = useCallback((value: number) => {
    volumeRef.current = value;
    if (playingRef.current) playingRef.current.volume = value;
    setVolume(value);
  }, []);
  const toggleCC = useCallback(() => setShowCC((s) => !s), []);

  const formatDuration = useCallback(() => {
    const m = Math.floor(callDuration / 60).toString().padStart(2, '0');
    const s = (callDuration % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }, [callDuration]);

  useEffect(() => () => endCall(), [endCall]);

  return {
    isCallActive, isConnecting, isMuted, aiSpeaking, callDuration, volume, showCC,
    transcripts, micError,
    startCall, endCall, toggleMute, adjustVolume, toggleCC, formatDuration,
  };
}
