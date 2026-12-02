export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      admin_audit_logs: {
        Row: {
          action: string
          admin_id: string | null
          created_at: string | null
          details: Json | null
          id: string
          ip_address: string | null
          target_id: string | null
          target_type: string
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_id?: string | null
          created_at?: string | null
          details?: Json | null
          id?: string
          ip_address?: string | null
          target_id?: string | null
          target_type: string
        }
        Update: {
          action?: string
          admin_id?: string | null
          created_at?: string | null
          details?: Json | null
          id?: string
          ip_address?: string | null
          target_id?: string | null
          target_type?: string
        }
        Relationships: []
      }
      agent_execution_queue: {
        Row: {
          command: string
          completed_at: string | null
          created_at: string
          id: string
          keyword: string | null
          kill_switch: boolean
          result: Json | null
          server_id: string | null
          started_at: string | null
          status: string
          user_id: string
          vision_data: Json | null
        }
        ComputedFields: never
        Insert: {
          command: string
          completed_at?: string | null
          created_at?: string
          id?: string
          keyword?: string | null
          kill_switch?: boolean
          result?: Json | null
          server_id?: string | null
          started_at?: string | null
          status?: string
          user_id: string
          vision_data?: Json | null
        }
        Update: {
          command?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          keyword?: string | null
          kill_switch?: boolean
          result?: Json | null
          server_id?: string | null
          started_at?: string | null
          status?: string
          user_id?: string
          vision_data?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_execution_queue_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "saved_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_status: {
        Row: {
          agent_version: string | null
          id: string
          is_online: boolean
          last_heartbeat: string | null
          metadata: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_version?: string | null
          id?: string
          is_online?: boolean
          last_heartbeat?: string | null
          metadata?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_version?: string | null
          id?: string
          is_online?: boolean
          last_heartbeat?: string | null
          metadata?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      agent_swarm_sessions: {
        Row: {
          active_agents: number
          completed_agents: number
          created_at: string
          id: string
          max_agents: number
          name: string
          objective: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active_agents?: number
          completed_agents?: number
          created_at?: string
          id?: string
          max_agents?: number
          name?: string
          objective?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          active_agents?: number
          completed_agents?: number
          created_at?: string
          id?: string
          max_agents?: number
          name?: string
          objective?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      agent_swarm_tasks: {
        Row: {
          agent_index: number
          completed_at: string | null
          created_at: string
          error_message: string | null
          id: string
          model: string | null
          prompt: string
          result: string | null
          role: string
          role_label: string
          session_id: string
          started_at: string | null
          status: string
          tokens_used: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_index: number
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          model?: string | null
          prompt: string
          result?: string | null
          role?: string
          role_label?: string
          session_id: string
          started_at?: string | null
          status?: string
          tokens_used?: number | null
          user_id: string
        }
        Update: {
          agent_index?: number
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          model?: string | null
          prompt?: string
          result?: string | null
          role?: string
          role_label?: string
          session_id?: string
          started_at?: string | null
          status?: string
          tokens_used?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_swarm_tasks_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "agent_swarm_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_feedback: {
        Row: {
          created_at: string | null
          flagged: boolean | null
          id: string
          input_text: string
          output_text: string
          score: number | null
          self_notes: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          flagged?: boolean | null
          id?: string
          input_text: string
          output_text: string
          score?: number | null
          self_notes?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          flagged?: boolean | null
          id?: string
          input_text?: string
          output_text?: string
          score?: number | null
          self_notes?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ai_infrastructure_settings: {
        Row: {
          advanced_addons: NonNullable<Json>
          blocked_keywords: string[]
          config_updated_at: string
          config_version: number
          default_model: string
          engine_base_url: string
          engine_enabled: boolean
          engine_request_timeout_ms: number
          fallback_model: string
          fine_tune_enabled: boolean
          id: string
          kill_switch: boolean
          max_tokens: number
          notes: string | null
          rag_enabled: boolean
          rag_top_k: number
          safety_level: string
          system_prompt_override: string | null
          temperature: number
          updated_at: string
          updated_by: string | null
          use_ai_memory: boolean
          use_writing_style: boolean
        }
        ComputedFields: never
        Insert: {
          advanced_addons?: NonNullable<Json>
          blocked_keywords?: string[]
          config_updated_at?: string
          config_version?: number
          default_model?: string
          engine_base_url?: string
          engine_enabled?: boolean
          engine_request_timeout_ms?: number
          fallback_model?: string
          fine_tune_enabled?: boolean
          id?: string
          kill_switch?: boolean
          max_tokens?: number
          notes?: string | null
          rag_enabled?: boolean
          rag_top_k?: number
          safety_level?: string
          system_prompt_override?: string | null
          temperature?: number
          updated_at?: string
          updated_by?: string | null
          use_ai_memory?: boolean
          use_writing_style?: boolean
        }
        Update: {
          advanced_addons?: NonNullable<Json>
          blocked_keywords?: string[]
          config_updated_at?: string
          config_version?: number
          default_model?: string
          engine_base_url?: string
          engine_enabled?: boolean
          engine_request_timeout_ms?: number
          fallback_model?: string
          fine_tune_enabled?: boolean
          id?: string
          kill_switch?: boolean
          max_tokens?: number
          notes?: string | null
          rag_enabled?: boolean
          rag_top_k?: number
          safety_level?: string
          system_prompt_override?: string | null
          temperature?: number
          updated_at?: string
          updated_by?: string | null
          use_ai_memory?: boolean
          use_writing_style?: boolean
        }
        Relationships: []
      }
      ai_interactions: {
        Row: {
          ai_response: string
          auto_category: string | null
          category: string | null
          context_tags: string[] | null
          created_at: string
          id: string
          persona: string | null
          speaker: string | null
          topic: string | null
          updated_at: string
          user_id: string | null
          user_input: string
        }
        ComputedFields: never
        Insert: {
          ai_response: string
          auto_category?: string | null
          category?: string | null
          context_tags?: string[] | null
          created_at?: string
          id?: string
          persona?: string | null
          speaker?: string | null
          topic?: string | null
          updated_at?: string
          user_id?: string | null
          user_input: string
        }
        Update: {
          ai_response?: string
          auto_category?: string | null
          category?: string | null
          context_tags?: string[] | null
          created_at?: string
          id?: string
          persona?: string | null
          speaker?: string | null
          topic?: string | null
          updated_at?: string
          user_id?: string | null
          user_input?: string
        }
        Relationships: []
      }
      ai_memory: {
        Row: {
          category: string
          content: string | null
          created_at: string | null
          details: string
          id: string
          metadata: Json | null
          source: string
          topic: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          content?: string | null
          created_at?: string | null
          details: string
          id?: string
          metadata?: Json | null
          source?: string
          topic: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          category?: string
          content?: string | null
          created_at?: string | null
          details?: string
          id?: string
          metadata?: Json | null
          source?: string
          topic?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ai_memory_review: {
        Row: {
          category: string | null
          confidence: number | null
          content: string
          created_at: string
          id: string
          memory_id: string | null
          notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          confidence?: number | null
          content: string
          created_at?: string
          id?: string
          memory_id?: string | null
          notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id?: string | null
        }
        Update: {
          category?: string | null
          confidence?: number | null
          content?: string
          created_at?: string
          id?: string
          memory_id?: string | null
          notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id?: string | null
        }
        Relationships: []
      }
      ai_usage: {
        Row: {
          created_at: string | null
          email: string | null
          id: string
          last_reset: string | null
          metadata: Json | null
          model: string | null
          status: string | null
          stt_requests: number
          tokens_used: number
          tts_requests: number | null
          updated_at: string | null
          user_id: string | null
          user_plan: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email?: string | null
          id?: string
          last_reset?: string | null
          metadata?: Json | null
          model?: string | null
          status?: string | null
          stt_requests?: number
          tokens_used?: number
          tts_requests?: number | null
          updated_at?: string | null
          user_id?: string | null
          user_plan?: string
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: string
          last_reset?: string | null
          metadata?: Json | null
          model?: string | null
          status?: string | null
          stt_requests?: number
          tokens_used?: number
          tts_requests?: number | null
          updated_at?: string | null
          user_id?: string | null
          user_plan?: string
        }
        Relationships: []
      }
      ai_usage_events: {
        Row: {
          created_at: string
          details: NonNullable<Json>
          id: string
          input_tokens: number
          media_tokens: number
          modality: string
          model: string | null
          output_tokens: number
          request_id: string | null
          tool: string
          total_tokens: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: NonNullable<Json>
          id: string
          input_tokens?: number
          media_tokens?: number
          modality: string
          model?: string | null
          output_tokens?: number
          request_id?: string | null
          tool: string
          total_tokens?: number
          user_id: string
        }
        Update: {
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          input_tokens?: number
          media_tokens?: number
          modality?: string
          model?: string | null
          output_tokens?: number
          request_id?: string | null
          tool?: string
          total_tokens?: number
          user_id?: string
        }
        Relationships: []
      }
      android_app_ideas: {
        Row: {
          builder_tool: string
          category: string
          created_at: string
          description: string
          icon_url: string | null
          id: string
          name: string
          needs_backend: boolean
          pkg: string
          price: number
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          builder_tool?: string
          category?: string
          created_at?: string
          description?: string
          icon_url?: string | null
          id?: string
          name: string
          needs_backend?: boolean
          pkg: string
          price?: number
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          builder_tool?: string
          category?: string
          created_at?: string
          description?: string
          icon_url?: string | null
          id?: string
          name?: string
          needs_backend?: boolean
          pkg?: string
          price?: number
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      api_keys: {
        Row: {
          created_at: string
          expires_at: string | null
          id: number
          key: string
          usage_count: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: never
          key: string
          usage_count?: number
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: never
          key?: string
          usage_count?: number
          user_id?: string
        }
        Relationships: []
      }
      api_keywords: {
        Row: {
          action: string
          active: boolean | null
          description: string | null
          id: string
          keyword: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          active?: boolean | null
          description?: string | null
          id?: string
          keyword: string
          updated_at?: string | null
        }
        Update: {
          action?: string
          active?: boolean | null
          description?: string | null
          id?: string
          keyword?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      app_milestones: {
        Row: {
          created_at: string | null
          date: string | null
          description: string | null
          id: number
          name: string
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          date?: string | null
          description?: string | null
          id?: never
          name: string
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          date?: string | null
          description?: string | null
          id?: never
          name?: string
          status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      auto_promo_history: {
        Row: {
          caption_hash: string
          created_at: string
          id: string
          topic: string | null
          video_id: string | null
        }
        ComputedFields: never
        Insert: {
          caption_hash: string
          created_at?: string
          id?: string
          topic?: string | null
          video_id?: string | null
        }
        Update: {
          caption_hash?: string
          created_at?: string
          id?: string
          topic?: string | null
          video_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "auto_promo_history_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "promo_video_library"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_promo_settings: {
        Row: {
          enabled: boolean
          hourly_cap: number
          id: number
          last_posted_at: string | null
          last_run_at: string | null
          min_gap_minutes: number
          topics: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          hourly_cap?: number
          id?: number
          last_posted_at?: string | null
          last_run_at?: string | null
          min_gap_minutes?: number
          topics?: string[]
          updated_at?: string
        }
        Update: {
          enabled?: boolean
          hourly_cap?: number
          id?: number
          last_posted_at?: string | null
          last_run_at?: string | null
          min_gap_minutes?: number
          topics?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      broadcast_history: {
        Row: {
          body: string
          created_at: string | null
          id: string
          recipients_count: number
          sent_at: string | null
          sent_by: string | null
          status: string | null
          subject: string
          target_audience: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string | null
          id?: string
          recipients_count?: number
          sent_at?: string | null
          sent_by?: string | null
          status?: string | null
          subject: string
          target_audience: string
        }
        Update: {
          body?: string
          created_at?: string | null
          id?: string
          recipients_count?: number
          sent_at?: string | null
          sent_by?: string | null
          status?: string | null
          subject?: string
          target_audience?: string
        }
        Relationships: []
      }
      build_logs: {
        Row: {
          build_type: string
          completed_at: string | null
          created_at: string
          id: string
          log_output: string | null
          status: string
          triggered_by: string | null
          version_code: number | null
          version_name: string | null
        }
        ComputedFields: never
        Insert: {
          build_type?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          log_output?: string | null
          status?: string
          triggered_by?: string | null
          version_code?: number | null
          version_name?: string | null
        }
        Update: {
          build_type?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          log_output?: string | null
          status?: string
          triggered_by?: string | null
          version_code?: number | null
          version_name?: string | null
        }
        Relationships: []
      }
      buyers: {
        Row: {
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          last_purchase_date: string | null
          phone: string | null
          stripe_customer_id: string | null
          subscription_status: string | null
          total_purchases: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          last_purchase_date?: string | null
          phone?: string | null
          stripe_customer_id?: string | null
          subscription_status?: string | null
          total_purchases?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          last_purchase_date?: string | null
          phone?: string | null
          stripe_customer_id?: string | null
          subscription_status?: string | null
          total_purchases?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      call_logs: {
        Row: {
          created_at: string
          duration_seconds: number | null
          end_time: string | null
          id: string
          mute_count: number | null
          start_time: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_seconds?: number | null
          end_time?: string | null
          id?: string
          mute_count?: number | null
          start_time?: string
          user_id: string
        }
        Update: {
          created_at?: string
          duration_seconds?: number | null
          end_time?: string | null
          id?: string
          mute_count?: number | null
          start_time?: string
          user_id?: string
        }
        Relationships: []
      }
      chapter_activity: {
        Row: {
          active_members_30d: number
          chapter_id: string
          chapter_name: string
          id: string
          member_count: number
          rank: number | null
          total_score: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active_members_30d?: number
          chapter_id: string
          chapter_name: string
          id?: string
          member_count?: number
          rank?: number | null
          total_score?: number
          updated_at?: string
        }
        Update: {
          active_members_30d?: number
          chapter_id?: string
          chapter_name?: string
          id?: string
          member_count?: number
          rank?: number | null
          total_score?: number
          updated_at?: string
        }
        Relationships: []
      }
      chapter_awards: {
        Row: {
          award_date: string | null
          award_type: string | null
          chapter_id: string | null
          created_at: string | null
          description: string | null
          id: string
          title: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          award_date?: string | null
          award_type?: string | null
          chapter_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          title: string
          user_id?: string | null
        }
        Update: {
          award_date?: string | null
          award_type?: string | null
          chapter_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          title?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chapter_awards_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      chapter_officers: {
        Row: {
          chapter_id: string
          created_at: string
          id: string
          office: string
          term_year: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chapter_id: string
          created_at?: string
          id?: string
          office: string
          term_year: number
          user_id: string
        }
        Update: {
          chapter_id?: string
          created_at?: string
          id?: string
          office?: string
          term_year?: number
          user_id?: string
        }
        Relationships: []
      }
      chapter_requests: {
        Row: {
          admin_notes: string | null
          chapter_name: string
          city: string | null
          created_at: string
          id: string
          reviewed_at: string | null
          reviewed_by: string | null
          school_name: string | null
          state: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          chapter_name: string
          city?: string | null
          created_at?: string
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          school_name?: string | null
          state: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          chapter_name?: string
          city?: string | null
          created_at?: string
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          school_name?: string | null
          state?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      chapters: {
        Row: {
          city: string | null
          created_at: string | null
          id: string
          name: string
          state: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          created_at?: string | null
          id?: string
          name: string
          state: string
          updated_at?: string | null
        }
        Update: {
          city?: string | null
          created_at?: string | null
          id?: string
          name?: string
          state?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      character_references: {
        Row: {
          context: string | null
          created_at: string | null
          description: string | null
          era: string | null
          generation_count: number | null
          id: string
          is_primary: boolean | null
          is_system: boolean | null
          metadata: Json | null
          name: string
          pronouns: string | null
          reference_photo_path: string | null
          reference_photo_url: string
          slug: string
          traits: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          context?: string | null
          created_at?: string | null
          description?: string | null
          era?: string | null
          generation_count?: number | null
          id?: string
          is_primary?: boolean | null
          is_system?: boolean | null
          metadata?: Json | null
          name: string
          pronouns?: string | null
          reference_photo_path?: string | null
          reference_photo_url: string
          slug: string
          traits?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          context?: string | null
          created_at?: string | null
          description?: string | null
          era?: string | null
          generation_count?: number | null
          id?: string
          is_primary?: boolean | null
          is_system?: boolean | null
          metadata?: Json | null
          name?: string
          pronouns?: string | null
          reference_photo_path?: string | null
          reference_photo_url?: string
          slug?: string
          traits?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      chat_conversations: {
        Row: {
          created_at: string
          id: string
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string | null
          id: string
          image_url: string | null
          metadata: Json | null
          role: string
          tokens_used: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string | null
          id?: string
          image_url?: string | null
          metadata?: Json | null
          role: string
          tokens_used?: number | null
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string | null
          id?: string
          image_url?: string | null
          metadata?: Json | null
          role?: string
          tokens_used?: number | null
          user_id?: string
        }
        Relationships: []
      }
      conversation_imports: {
        Row: {
          created_at: string | null
          filename: string | null
          id: string
          imported_at: string | null
          message_count: number | null
          raw_json: Json | null
          source: string
          status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          filename?: string | null
          id?: string
          imported_at?: string | null
          message_count?: number | null
          raw_json?: Json | null
          source?: string
          status?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          filename?: string | null
          id?: string
          imported_at?: string | null
          message_count?: number | null
          raw_json?: Json | null
          source?: string
          status?: string | null
          user_id?: string
        }
        Relationships: []
      }
      cridergpt_api_keys: {
        Row: {
          active: boolean | null
          created_at: string | null
          created_by: string
          id: string
          key_hash: string
          label: string | null
          permissions: Json | null
          rate_limit_per_minute: number | null
          revoked_at: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          created_at?: string | null
          created_by: string
          id?: string
          key_hash: string
          label?: string | null
          permissions?: Json | null
          rate_limit_per_minute?: number | null
          revoked_at?: string | null
        }
        Update: {
          active?: boolean | null
          created_at?: string | null
          created_by?: string
          id?: string
          key_hash?: string
          label?: string | null
          permissions?: Json | null
          rate_limit_per_minute?: number | null
          revoked_at?: string | null
        }
        Relationships: []
      }
      cridergpt_api_logs: {
        Row: {
          command: string | null
          created_at: string | null
          endpoint: string | null
          flags: Json | null
          id: string
          status: string | null
          user_email: string | null
        }
        ComputedFields: never
        Insert: {
          command?: string | null
          created_at?: string | null
          endpoint?: string | null
          flags?: Json | null
          id?: string
          status?: string | null
          user_email?: string | null
        }
        Update: {
          command?: string | null
          created_at?: string | null
          endpoint?: string | null
          flags?: Json | null
          id?: string
          status?: string | null
          user_email?: string | null
        }
        Relationships: []
      }
      cridergpt_api_settings: {
        Row: {
          endpoint_overrides: Json | null
          id: string
          kill_switch: boolean | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          endpoint_overrides?: Json | null
          id?: string
          kill_switch?: boolean | null
          updated_at?: string | null
        }
        Update: {
          endpoint_overrides?: Json | null
          id?: string
          kill_switch?: boolean | null
          updated_at?: string | null
        }
        Relationships: []
      }
      cridergpt_public_api_keys: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          is_active: boolean
          key_hash: string
          key_prefix: string
          last_used_at: string | null
          name: string
          rate_limit_per_min: number
          scopes: string[]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          key_hash: string
          key_prefix: string
          last_used_at?: string | null
          name: string
          rate_limit_per_min?: number
          scopes?: string[]
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          key_hash?: string
          key_prefix?: string
          last_used_at?: string | null
          name?: string
          rate_limit_per_min?: number
          scopes?: string[]
          user_id?: string
        }
        Relationships: []
      }
      cridergpt_public_api_usage: {
        Row: {
          api_key_id: string | null
          created_at: string
          endpoint: string
          id: string
          latency_ms: number | null
          routed_to: string | null
          status: number
          tokens_used: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          api_key_id?: string | null
          created_at?: string
          endpoint: string
          id?: string
          latency_ms?: number | null
          routed_to?: string | null
          status: number
          tokens_used?: number | null
          user_id?: string | null
        }
        Update: {
          api_key_id?: string | null
          created_at?: string
          endpoint?: string
          id?: string
          latency_ms?: number | null
          routed_to?: string | null
          status?: number
          tokens_used?: number | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cridergpt_public_api_usage_api_key_id_fkey"
            columns: ["api_key_id"]
            isOneToOne: false
            referencedRelation: "cridergpt_public_api_keys"
            referencedColumns: ["id"]
          },
        ]
      }
      cridergpt_training_corpus: {
        Row: {
          category: string | null
          content: string
          created_at: string | null
          id: string
          metadata: Json | null
          source_id: string | null
          source_table: string
          topic: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content: string
          created_at?: string | null
          id?: string
          metadata?: Json | null
          source_id?: string | null
          source_table: string
          topic?: string | null
        }
        Update: {
          category?: string | null
          content?: string
          created_at?: string | null
          id?: string
          metadata?: Json | null
          source_id?: string | null
          source_table?: string
          topic?: string | null
        }
        Relationships: []
      }
      cridergpt_training_data: {
        Row: {
          category: string
          content: string
          created_at: string
          data_type: string
          dataset_name: string
          description: string | null
          id: string
          metadata: Json | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          content: string
          created_at?: string
          data_type?: string
          dataset_name: string
          description?: string | null
          id?: string
          metadata?: Json | null
          status?: string
          updated_at?: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          data_type?: string
          dataset_name?: string
          description?: string | null
          id?: string
          metadata?: Json | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      customers: {
        Row: {
          created_at: string | null
          email: string | null
          id: number
          name: string | null
          stripe_customer_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email?: string | null
          id?: never
          name?: string | null
          stripe_customer_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: never
          name?: string | null
          stripe_customer_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      demo_usage: {
        Row: {
          created_at: string | null
          id: string
          ip_address: string | null
          last_used_at: string | null
          max_messages: number | null
          messages_sent: number | null
          session_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          ip_address?: string | null
          last_used_at?: string | null
          max_messages?: number | null
          messages_sent?: number | null
          session_id: string
          user_agent?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          ip_address?: string | null
          last_used_at?: string | null
          max_messages?: number | null
          messages_sent?: number | null
          session_id?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      dev_tasks: {
        Row: {
          attempts: number
          completed_at: string | null
          created_at: string
          error: string | null
          id: string
          model: string
          priority: number
          prompt: string
          result: string | null
          started_at: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          model?: string
          priority?: number
          prompt: string
          result?: string | null
          started_at?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attempts?: number
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          model?: string
          priority?: number
          prompt?: string
          result?: string | null
          started_at?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      device_push_tokens: {
        Row: {
          created_at: string
          device_label: string | null
          enabled: boolean
          id: string
          last_seen_at: string
          platform: string
          token: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_label?: string | null
          enabled?: boolean
          id?: string
          last_seen_at?: string
          platform: string
          token: string
          user_id: string
        }
        Update: {
          created_at?: string
          device_label?: string | null
          enabled?: boolean
          id?: string
          last_seen_at?: string
          platform?: string
          token?: string
          user_id?: string
        }
        Relationships: []
      }
      digest_preferences: {
        Row: {
          day_of_week: number
          last_sent_at: string | null
          updated_at: string
          user_id: string
          weekly_enabled: boolean
        }
        ComputedFields: never
        Insert: {
          day_of_week?: number
          last_sent_at?: string | null
          updated_at?: string
          user_id: string
          weekly_enabled?: boolean
        }
        Update: {
          day_of_week?: number
          last_sent_at?: string | null
          updated_at?: string
          user_id?: string
          weekly_enabled?: boolean
        }
        Relationships: []
      }
      digital_products: {
        Row: {
          active: boolean
          category: string | null
          cover_image_url: string | null
          created_at: string
          created_by: string | null
          currency: string
          description: string | null
          download_url: string | null
          featured: boolean
          gallery_urls: string[] | null
          id: string
          license_terms: string | null
          max_redemptions: number | null
          metadata: NonNullable<Json>
          price_cents: number
          product_type: string
          redemption_count: number
          slug: string
          sort_order: number
          stripe_price_id: string | null
          tags: string[] | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category?: string | null
          cover_image_url?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          download_url?: string | null
          featured?: boolean
          gallery_urls?: string[] | null
          id?: string
          license_terms?: string | null
          max_redemptions?: number | null
          metadata?: NonNullable<Json>
          price_cents?: number
          product_type?: string
          redemption_count?: number
          slug: string
          sort_order?: number
          stripe_price_id?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          category?: string | null
          cover_image_url?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          download_url?: string | null
          featured?: boolean
          gallery_urls?: string[] | null
          id?: string
          license_terms?: string | null
          max_redemptions?: number | null
          metadata?: NonNullable<Json>
          price_cents?: number
          product_type?: string
          redemption_count?: number
          slug?: string
          sort_order?: number
          stripe_price_id?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      engine_runtime_status: {
        Row: {
          ack_config_version: number
          active_model: string | null
          base_url: string
          capabilities: NonNullable<Json>
          config_synced: boolean | null
          config_version: number
          engine_id: string
          engine_version: string | null
          git_sha: string | null
          hostname: string | null
          last_error: string | null
          last_health_check: string | null
          last_heartbeat: string | null
          latency_ms: number | null
          metadata: NonNullable<Json>
          online: boolean
          services: NonNullable<Json>
          started_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ack_config_version?: number
          active_model?: string | null
          base_url?: string
          capabilities?: NonNullable<Json>
          config_synced?: never
          config_version?: number
          engine_id?: string
          engine_version?: string | null
          git_sha?: string | null
          hostname?: string | null
          last_error?: string | null
          last_health_check?: string | null
          last_heartbeat?: string | null
          latency_ms?: number | null
          metadata?: NonNullable<Json>
          online?: boolean
          services?: NonNullable<Json>
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          ack_config_version?: number
          active_model?: string | null
          base_url?: string
          capabilities?: NonNullable<Json>
          config_synced?: never
          config_version?: number
          engine_id?: string
          engine_version?: string | null
          git_sha?: string | null
          hostname?: string | null
          last_error?: string | null
          last_health_check?: string | null
          last_heartbeat?: string | null
          latency_ms?: number | null
          metadata?: NonNullable<Json>
          online?: boolean
          services?: NonNullable<Json>
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          category: string | null
          chapter_id: string | null
          created_at: string | null
          created_by: string
          description: string | null
          end_time: string | null
          event_date: string
          event_time: string | null
          id: string
          title: string
          updated_at: string | null
          visibility: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chapter_id?: string | null
          created_at?: string | null
          created_by: string
          description?: string | null
          end_time?: string | null
          event_date: string
          event_time?: string | null
          id?: string
          title: string
          updated_at?: string | null
          visibility?: string
        }
        Update: {
          category?: string | null
          chapter_id?: string | null
          created_at?: string | null
          created_by?: string
          description?: string | null
          end_time?: string | null
          event_date?: string
          event_time?: string | null
          id?: string
          title?: string
          updated_at?: string | null
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "events_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      farmbureau_leads: {
        Row: {
          county: string | null
          created_at: string
          email: string
          farm_name: string | null
          herd_size: number | null
          id: string
          livestock_type: string | null
          message: string | null
          name: string
          phone: string | null
          source: string
          status: string
        }
        ComputedFields: never
        Insert: {
          county?: string | null
          created_at?: string
          email: string
          farm_name?: string | null
          herd_size?: number | null
          id?: string
          livestock_type?: string | null
          message?: string | null
          name: string
          phone?: string | null
          source?: string
          status?: string
        }
        Update: {
          county?: string | null
          created_at?: string
          email?: string
          farm_name?: string | null
          herd_size?: number | null
          id?: string
          livestock_type?: string | null
          message?: string | null
          name?: string
          phone?: string | null
          source?: string
          status?: string
        }
        Relationships: []
      }
      feature_notifications: {
        Row: {
          created_at: string | null
          data: Json | null
          id: string
          notification_type: string
          read: boolean | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          data?: Json | null
          id?: string
          notification_type: string
          read?: boolean | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          data?: Json | null
          id?: string
          notification_type?: string
          read?: boolean | null
          user_id?: string
        }
        Relationships: []
      }
      feature_settings: {
        Row: {
          created_at: string | null
          harvest_helper_enabled: boolean | null
          id: string
          innovator_enabled: boolean | null
          savannah_tone_enabled: boolean | null
          tech_tillage_enabled: boolean | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          harvest_helper_enabled?: boolean | null
          id?: string
          innovator_enabled?: boolean | null
          savannah_tone_enabled?: boolean | null
          tech_tillage_enabled?: boolean | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          harvest_helper_enabled?: boolean | null
          id?: string
          innovator_enabled?: boolean | null
          savannah_tone_enabled?: boolean | null
          tech_tillage_enabled?: boolean | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      feature_throttles: {
        Row: {
          description: string | null
          enabled: boolean
          feature_key: string
          id: string
          retention_days: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          enabled?: boolean
          feature_key: string
          id?: string
          retention_days?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          description?: string | null
          enabled?: boolean
          feature_key?: string
          id?: string
          retention_days?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      fermentation_logs: {
        Row: {
          batch_name: string
          created_at: string
          day_number: number | null
          grade: string | null
          id: string
          image_url: string | null
          ingredients: string | null
          notes: string | null
          product_type: string | null
          report: Json | null
          score: number | null
          stage_observed: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          batch_name: string
          created_at?: string
          day_number?: number | null
          grade?: string | null
          id?: string
          image_url?: string | null
          ingredients?: string | null
          notes?: string | null
          product_type?: string | null
          report?: Json | null
          score?: number | null
          stage_observed?: string | null
          user_id: string
        }
        Update: {
          batch_name?: string
          created_at?: string
          day_number?: number | null
          grade?: string | null
          id?: string
          image_url?: string | null
          ingredients?: string | null
          notes?: string | null
          product_type?: string | null
          report?: Json | null
          score?: number | null
          stage_observed?: string | null
          user_id?: string
        }
        Relationships: []
      }
      filter_orders: {
        Row: {
          admin_notes: string | null
          agreed_price: number | null
          created_at: string
          customer_email: string
          customer_name: string
          customer_phone: string | null
          customer_snapchat: string | null
          delivery_url: string | null
          description: string
          discount_applied: number | null
          discount_reason: string | null
          filter_type: string
          id: string
          payment_method: string | null
          payment_status: string
          price_range_max: number
          price_range_min: number
          reference_images: string[] | null
          status: string
          stripe_payment_id: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          agreed_price?: number | null
          created_at?: string
          customer_email: string
          customer_name: string
          customer_phone?: string | null
          customer_snapchat?: string | null
          delivery_url?: string | null
          description: string
          discount_applied?: number | null
          discount_reason?: string | null
          filter_type: string
          id?: string
          payment_method?: string | null
          payment_status?: string
          price_range_max?: number
          price_range_min?: number
          reference_images?: string[] | null
          status?: string
          stripe_payment_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          admin_notes?: string | null
          agreed_price?: number | null
          created_at?: string
          customer_email?: string
          customer_name?: string
          customer_phone?: string | null
          customer_snapchat?: string | null
          delivery_url?: string | null
          description?: string
          discount_applied?: number | null
          discount_reason?: string | null
          filter_type?: string
          id?: string
          payment_method?: string | null
          payment_status?: string
          price_range_max?: number
          price_range_min?: number
          reference_images?: string[] | null
          status?: string
          stripe_payment_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      founders: {
        Row: {
          added_at: string | null
          email: string
          id: string
          is_active: boolean | null
          last_verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          added_at?: string | null
          email: string
          id?: string
          is_active?: boolean | null
          last_verified_at?: string | null
        }
        Update: {
          added_at?: string | null
          email?: string
          id?: string
          is_active?: boolean | null
          last_verified_at?: string | null
        }
        Relationships: []
      }
      guardian_alerts: {
        Row: {
          acknowledged: boolean | null
          activity_log_id: string | null
          alert_type: string
          child_id: string
          created_at: string | null
          description: string | null
          guardian_id: string
          id: string
          severity: string
          title: string
        }
        ComputedFields: never
        Insert: {
          acknowledged?: boolean | null
          activity_log_id?: string | null
          alert_type: string
          child_id: string
          created_at?: string | null
          description?: string | null
          guardian_id: string
          id?: string
          severity?: string
          title: string
        }
        Update: {
          acknowledged?: boolean | null
          activity_log_id?: string | null
          alert_type?: string
          child_id?: string
          created_at?: string | null
          description?: string | null
          guardian_id?: string
          id?: string
          severity?: string
          title?: string
        }
        Relationships: []
      }
      guardian_relationships: {
        Row: {
          child_email: string | null
          child_id: string | null
          child_phone: string | null
          created_at: string | null
          guardian_id: string
          id: string
          invite_code: string | null
          monitoring_enabled: boolean | null
          relationship_label: string | null
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          child_email?: string | null
          child_id?: string | null
          child_phone?: string | null
          created_at?: string | null
          guardian_id: string
          id?: string
          invite_code?: string | null
          monitoring_enabled?: boolean | null
          relationship_label?: string | null
          status?: string
          updated_at?: string | null
        }
        Update: {
          child_email?: string | null
          child_id?: string | null
          child_phone?: string | null
          created_at?: string | null
          guardian_id?: string
          id?: string
          invite_code?: string | null
          monitoring_enabled?: boolean | null
          relationship_label?: string | null
          status?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      guardian_settings: {
        Row: {
          created_at: string | null
          email_daily_summary: boolean | null
          id: string
          monitor_chat_content: boolean | null
          monitor_file_uploads: boolean | null
          quiet_hours_end: string | null
          quiet_hours_start: string | null
          receive_real_time_notifications: boolean | null
          relationship_id: string
          updated_at: string | null
          usage_time_alerts: boolean | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email_daily_summary?: boolean | null
          id?: string
          monitor_chat_content?: boolean | null
          monitor_file_uploads?: boolean | null
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          receive_real_time_notifications?: boolean | null
          relationship_id: string
          updated_at?: string | null
          usage_time_alerts?: boolean | null
        }
        Update: {
          created_at?: string | null
          email_daily_summary?: boolean | null
          id?: string
          monitor_chat_content?: boolean | null
          monitor_file_uploads?: boolean | null
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          receive_real_time_notifications?: boolean | null
          relationship_id?: string
          updated_at?: string | null
          usage_time_alerts?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "guardian_settings_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "guardian_relationships"
            referencedColumns: ["id"]
          },
        ]
      }
      hatch_batches: {
        Row: {
          actual_hatch_date: string | null
          batch_code: string
          breed: string | null
          created_at: string
          eggs_not_set: number | null
          eggs_set: number | null
          eggs_shipped: number | null
          expected_hatch_date: string | null
          id: string
          incubator_id: string | null
          lockdown_date: string | null
          notes: string | null
          npip_code: string | null
          owner_id: string
          reason_not_set: string | null
          set_date: string | null
          shipment_date: string | null
          source_row: NonNullable<Json>
          status: string
          supplier_id: string | null
          supplier_invoice: string | null
          supplier_item_number: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actual_hatch_date?: string | null
          batch_code: string
          breed?: string | null
          created_at?: string
          eggs_not_set?: number | null
          eggs_set?: number | null
          eggs_shipped?: number | null
          expected_hatch_date?: string | null
          id?: string
          incubator_id?: string | null
          lockdown_date?: string | null
          notes?: string | null
          npip_code?: string | null
          owner_id: string
          reason_not_set?: string | null
          set_date?: string | null
          shipment_date?: string | null
          source_row?: NonNullable<Json>
          status?: string
          supplier_id?: string | null
          supplier_invoice?: string | null
          supplier_item_number?: string | null
          updated_at?: string
        }
        Update: {
          actual_hatch_date?: string | null
          batch_code?: string
          breed?: string | null
          created_at?: string
          eggs_not_set?: number | null
          eggs_set?: number | null
          eggs_shipped?: number | null
          expected_hatch_date?: string | null
          id?: string
          incubator_id?: string | null
          lockdown_date?: string | null
          notes?: string | null
          npip_code?: string | null
          owner_id?: string
          reason_not_set?: string | null
          set_date?: string | null
          shipment_date?: string | null
          source_row?: NonNullable<Json>
          status?: string
          supplier_id?: string | null
          supplier_invoice?: string | null
          supplier_item_number?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hatch_batches_incubator_fk"
            columns: ["incubator_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_incubators"
            referencedColumns: ["id", "owner_id"]
          },
          {
            foreignKeyName: "hatch_batches_supplier_fk"
            columns: ["supplier_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_suppliers"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      hatch_candling_events: {
        Row: {
          batch_id: string
          candling_day: number
          created_at: string
          developing_count: number | null
          fertile_count: number | null
          id: string
          notes: string | null
          owner_id: string
          performed_at: string | null
          questionable_count: number | null
          recorded_by: string | null
          removal_reason: string | null
          removed_count: number | null
          scheduled_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          candling_day: number
          created_at?: string
          developing_count?: number | null
          fertile_count?: number | null
          id?: string
          notes?: string | null
          owner_id: string
          performed_at?: string | null
          questionable_count?: number | null
          recorded_by?: string | null
          removal_reason?: string | null
          removed_count?: number | null
          scheduled_date?: string | null
          updated_at?: string
        }
        Update: {
          batch_id?: string
          candling_day?: number
          created_at?: string
          developing_count?: number | null
          fertile_count?: number | null
          id?: string
          notes?: string | null
          owner_id?: string
          performed_at?: string | null
          questionable_count?: number | null
          recorded_by?: string | null
          removal_reason?: string | null
          removed_count?: number | null
          scheduled_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hatch_candling_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batch_financials"
            referencedColumns: ["batch_id", "owner_id"]
          },
          {
            foreignKeyName: "hatch_candling_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batches"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      hatch_chick_groups: {
        Row: {
          batch_id: string
          breed: string | null
          brooder_location: string | null
          created_at: string
          current_count: number
          group_name: string | null
          hatch_date: string
          id: string
          initial_count: number
          notes: string | null
          owner_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          breed?: string | null
          brooder_location?: string | null
          created_at?: string
          current_count: number
          group_name?: string | null
          hatch_date: string
          id?: string
          initial_count: number
          notes?: string | null
          owner_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          batch_id?: string
          breed?: string | null
          brooder_location?: string | null
          created_at?: string
          current_count?: number
          group_name?: string | null
          hatch_date?: string
          id?: string
          initial_count?: number
          notes?: string | null
          owner_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hatch_chick_groups_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batch_financials"
            referencedColumns: ["batch_id", "owner_id"]
          },
          {
            foreignKeyName: "hatch_chick_groups_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batches"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      hatch_customers: {
        Row: {
          created_at: string
          display_name: string
          email: string | null
          id: string
          notes: string | null
          owner_id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          email?: string | null
          id?: string
          notes?: string | null
          owner_id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string
          email?: string | null
          id?: string
          notes?: string | null
          owner_id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      hatch_expenses: {
        Row: {
          amount: number
          batch_id: string
          created_at: string
          expense_date: string | null
          expense_type: string
          id: string
          invoice_reference: string | null
          notes: string | null
          owner_id: string
          updated_at: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          batch_id: string
          created_at?: string
          expense_date?: string | null
          expense_type: string
          id?: string
          invoice_reference?: string | null
          notes?: string | null
          owner_id: string
          updated_at?: string
          vendor?: string | null
        }
        Update: {
          amount?: number
          batch_id?: string
          created_at?: string
          expense_date?: string | null
          expense_type?: string
          id?: string
          invoice_reference?: string | null
          notes?: string | null
          owner_id?: string
          updated_at?: string
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hatch_expenses_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batch_financials"
            referencedColumns: ["batch_id", "owner_id"]
          },
          {
            foreignKeyName: "hatch_expenses_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batches"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      hatch_health_logs: {
        Row: {
          average_weight_oz: number | null
          batch_id: string
          brooder_temperature_f: number | null
          chick_group_id: string
          created_at: string
          health_status: string
          id: string
          log_date: string
          medication: string | null
          mortality_count: number
          notes: string | null
          owner_id: string
          symptoms: string | null
          treatment: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          average_weight_oz?: number | null
          batch_id: string
          brooder_temperature_f?: number | null
          chick_group_id: string
          created_at?: string
          health_status?: string
          id?: string
          log_date?: string
          medication?: string | null
          mortality_count?: number
          notes?: string | null
          owner_id: string
          symptoms?: string | null
          treatment?: string | null
          updated_at?: string
        }
        Update: {
          average_weight_oz?: number | null
          batch_id?: string
          brooder_temperature_f?: number | null
          chick_group_id?: string
          created_at?: string
          health_status?: string
          id?: string
          log_date?: string
          medication?: string | null
          mortality_count?: number
          notes?: string | null
          owner_id?: string
          symptoms?: string | null
          treatment?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hatch_health_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batch_financials"
            referencedColumns: ["batch_id", "owner_id"]
          },
          {
            foreignKeyName: "hatch_health_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batches"
            referencedColumns: ["id", "owner_id"]
          },
          {
            foreignKeyName: "hatch_health_group_fk"
            columns: ["chick_group_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_chick_groups"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      hatch_incubation_checks: {
        Row: {
          batch_id: string
          candling_status: string | null
          checked_at: string
          created_at: string
          egg_turner_status: string | null
          humidity_percent: number | null
          id: string
          incubation_day: number | null
          next_action: string | null
          notes: string | null
          observed_humidity_range: string | null
          owner_id: string
          recorded_by: string | null
          temperature_f: number | null
          vent_status: string | null
          water_reservoir_status: string | null
          water_type: string | null
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          candling_status?: string | null
          checked_at: string
          created_at?: string
          egg_turner_status?: string | null
          humidity_percent?: number | null
          id?: string
          incubation_day?: number | null
          next_action?: string | null
          notes?: string | null
          observed_humidity_range?: string | null
          owner_id: string
          recorded_by?: string | null
          temperature_f?: number | null
          vent_status?: string | null
          water_reservoir_status?: string | null
          water_type?: string | null
        }
        Update: {
          batch_id?: string
          candling_status?: string | null
          checked_at?: string
          created_at?: string
          egg_turner_status?: string | null
          humidity_percent?: number | null
          id?: string
          incubation_day?: number | null
          next_action?: string | null
          notes?: string | null
          observed_humidity_range?: string | null
          owner_id?: string
          recorded_by?: string | null
          temperature_f?: number | null
          vent_status?: string | null
          water_reservoir_status?: string | null
          water_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hatch_checks_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batch_financials"
            referencedColumns: ["batch_id", "owner_id"]
          },
          {
            foreignKeyName: "hatch_checks_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batches"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      hatch_incubators: {
        Row: {
          active: boolean
          capacity: number | null
          created_at: string
          id: string
          location: string | null
          manufacturer: string | null
          model: string | null
          name: string
          owner_id: string
          target_humidity_max: number | null
          target_humidity_min: number | null
          target_temperature_f: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          capacity?: number | null
          created_at?: string
          id?: string
          location?: string | null
          manufacturer?: string | null
          model?: string | null
          name: string
          owner_id: string
          target_humidity_max?: number | null
          target_humidity_min?: number | null
          target_temperature_f?: number | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          capacity?: number | null
          created_at?: string
          id?: string
          location?: string | null
          manufacturer?: string | null
          model?: string | null
          name?: string
          owner_id?: string
          target_humidity_max?: number | null
          target_humidity_min?: number | null
          target_temperature_f?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      hatch_inventory_events: {
        Row: {
          age_weeks: number | null
          batch_id: string
          breed: string | null
          created_at: string
          event_date: string
          event_type: string
          id: string
          notes: string | null
          owner_id: string
          quantity: number
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          age_weeks?: number | null
          batch_id: string
          breed?: string | null
          created_at?: string
          event_date?: string
          event_type: string
          id?: string
          notes?: string | null
          owner_id: string
          quantity: number
          reason?: string | null
        }
        Update: {
          age_weeks?: number | null
          batch_id?: string
          breed?: string | null
          created_at?: string
          event_date?: string
          event_type?: string
          id?: string
          notes?: string | null
          owner_id?: string
          quantity?: number
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hatch_inventory_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batch_financials"
            referencedColumns: ["batch_id", "owner_id"]
          },
          {
            foreignKeyName: "hatch_inventory_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batches"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      hatch_results: {
        Row: {
          assisted_hatches: number | null
          batch_id: string
          chick_losses: number | null
          chicks_hatched: number | null
          created_at: string
          hatch_completed_at: string | null
          id: string
          notes: string | null
          owner_id: string
          unhatched_eggs: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assisted_hatches?: number | null
          batch_id: string
          chick_losses?: number | null
          chicks_hatched?: number | null
          created_at?: string
          hatch_completed_at?: string | null
          id?: string
          notes?: string | null
          owner_id: string
          unhatched_eggs?: number | null
          updated_at?: string
        }
        Update: {
          assisted_hatches?: number | null
          batch_id?: string
          chick_losses?: number | null
          chicks_hatched?: number | null
          created_at?: string
          hatch_completed_at?: string | null
          id?: string
          notes?: string | null
          owner_id?: string
          unhatched_eggs?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hatch_results_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batch_financials"
            referencedColumns: ["batch_id", "owner_id"]
          },
          {
            foreignKeyName: "hatch_results_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batches"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      hatch_sale_items: {
        Row: {
          age_weeks: number | null
          batch_id: string
          breed: string | null
          created_at: string
          id: string
          line_total: number | null
          owner_id: string
          quantity: number
          sale_id: string
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          age_weeks?: number | null
          batch_id: string
          breed?: string | null
          created_at?: string
          id?: string
          line_total?: never
          owner_id: string
          quantity: number
          sale_id: string
          unit_price: number
        }
        Update: {
          age_weeks?: number | null
          batch_id?: string
          breed?: string | null
          created_at?: string
          id?: string
          line_total?: never
          owner_id?: string
          quantity?: number
          sale_id?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "hatch_sale_items_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batch_financials"
            referencedColumns: ["batch_id", "owner_id"]
          },
          {
            foreignKeyName: "hatch_sale_items_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batches"
            referencedColumns: ["id", "owner_id"]
          },
          {
            foreignKeyName: "hatch_sale_items_sale_fk"
            columns: ["sale_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_sales"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      hatch_sales: {
        Row: {
          amount_paid: number
          created_at: string
          customer_id: string | null
          discount: number
          id: string
          notes: string | null
          owner_id: string
          payment_status: string
          sale_date: string
          subtotal: number
          total: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number
          created_at?: string
          customer_id?: string | null
          discount?: number
          id?: string
          notes?: string | null
          owner_id: string
          payment_status?: string
          sale_date?: string
          subtotal?: number
          total?: never
          updated_at?: string
        }
        Update: {
          amount_paid?: number
          created_at?: string
          customer_id?: string | null
          discount?: number
          id?: string
          notes?: string | null
          owner_id?: string
          payment_status?: string
          sale_date?: string
          subtotal?: number
          total?: never
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hatch_sales_customer_fk"
            columns: ["customer_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_customers"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      hatch_suppliers: {
        Row: {
          created_at: string
          id: string
          name: string
          notes: string | null
          npip_code: string | null
          owner_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          notes?: string | null
          npip_code?: string | null
          owner_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          notes?: string | null
          npip_code?: string | null
          owner_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      hatch_supply_items: {
        Row: {
          actual_cost: number | null
          batch_id: string | null
          category: string
          created_at: string
          estimated_cost: number | null
          id: string
          item_name: string
          needed_by: string | null
          notes: string | null
          owner_id: string
          priority: string
          purchased: boolean
          purchased_at: string | null
          quantity: number
          unit: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actual_cost?: number | null
          batch_id?: string | null
          category?: string
          created_at?: string
          estimated_cost?: number | null
          id?: string
          item_name: string
          needed_by?: string | null
          notes?: string | null
          owner_id: string
          priority?: string
          purchased?: boolean
          purchased_at?: string | null
          quantity?: number
          unit?: string | null
          updated_at?: string
        }
        Update: {
          actual_cost?: number | null
          batch_id?: string | null
          category?: string
          created_at?: string
          estimated_cost?: number | null
          id?: string
          item_name?: string
          needed_by?: string | null
          notes?: string | null
          owner_id?: string
          priority?: string
          purchased?: boolean
          purchased_at?: string | null
          quantity?: number
          unit?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hatch_supply_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batch_financials"
            referencedColumns: ["batch_id", "owner_id"]
          },
          {
            foreignKeyName: "hatch_supply_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batches"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      hybrid_router_settings: {
        Row: {
          cloud_fallback: boolean
          enabled: boolean
          local_endpoint: string | null
          local_model: string
          max_local_latency_ms: number
          prefer_local_for: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cloud_fallback?: boolean
          enabled?: boolean
          local_endpoint?: string | null
          local_model?: string
          max_local_latency_ms?: number
          prefer_local_for?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          cloud_fallback?: boolean
          enabled?: boolean
          local_endpoint?: string | null
          local_model?: string
          max_local_latency_ms?: number
          prefer_local_for?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      iap_purchases: {
        Row: {
          amount_cents: number | null
          created_at: string
          currency: string | null
          expires_at: string | null
          id: string
          metadata: Json | null
          original_transaction_id: string | null
          platform: string
          product_id: string
          product_type: string
          purchase_token: string | null
          receipt_data: string | null
          status: string
          transaction_id: string | null
          updated_at: string
          user_id: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number | null
          created_at?: string
          currency?: string | null
          expires_at?: string | null
          id?: string
          metadata?: Json | null
          original_transaction_id?: string | null
          platform: string
          product_id: string
          product_type: string
          purchase_token?: string | null
          receipt_data?: string | null
          status?: string
          transaction_id?: string | null
          updated_at?: string
          user_id: string
          verified_at?: string | null
        }
        Update: {
          amount_cents?: number | null
          created_at?: string
          currency?: string | null
          expires_at?: string | null
          id?: string
          metadata?: Json | null
          original_transaction_id?: string | null
          platform?: string
          product_id?: string
          product_type?: string
          purchase_token?: string | null
          receipt_data?: string | null
          status?: string
          transaction_id?: string | null
          updated_at?: string
          user_id?: string
          verified_at?: string | null
        }
        Relationships: []
      }
      idea_planner_ideas: {
        Row: {
          blueprint_kind: string | null
          blueprint_svg: string | null
          created_at: string
          id: string
          mermaid: string | null
          notes: string | null
          parts: Json | null
          prompt: string
          status: string
          steps: Json | null
          summary: string | null
          tags: string[] | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blueprint_kind?: string | null
          blueprint_svg?: string | null
          created_at?: string
          id?: string
          mermaid?: string | null
          notes?: string | null
          parts?: Json | null
          prompt: string
          status?: string
          steps?: Json | null
          summary?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          blueprint_kind?: string | null
          blueprint_svg?: string | null
          created_at?: string
          id?: string
          mermaid?: string | null
          notes?: string | null
          parts?: Json | null
          prompt?: string
          status?: string
          steps?: Json | null
          summary?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      imported_messages: {
        Row: {
          content: string
          created_at: string | null
          id: string
          import_id: string
          message_timestamp: string | null
          role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          import_id: string
          message_timestamp?: string | null
          role: string
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          import_id?: string
          message_timestamp?: string | null
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "imported_messages_import_id_fkey"
            columns: ["import_id"]
            isOneToOne: false
            referencedRelation: "conversation_imports"
            referencedColumns: ["id"]
          },
        ]
      }
      launch_planner_tasks: {
        Row: {
          completed: boolean
          completed_at: string | null
          created_at: string
          description: string | null
          id: string
          notes: string | null
          phase: string
          phase_order: number
          task_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          description?: string | null
          id?: string
          notes?: string | null
          phase: string
          phase_order: number
          task_order: number
          title: string
          updated_at?: string
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          description?: string | null
          id?: string
          notes?: string | null
          phase?: string
          phase_order?: number
          task_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      learning_queue: {
        Row: {
          created_at: string | null
          detected_from: string | null
          gap_description: string | null
          id: string
          learned_data: string | null
          priority: number | null
          resolved_at: string | null
          source: string | null
          status: string | null
          topic: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          detected_from?: string | null
          gap_description?: string | null
          id?: string
          learned_data?: string | null
          priority?: number | null
          resolved_at?: string | null
          source?: string | null
          status?: string | null
          topic: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          detected_from?: string | null
          gap_description?: string | null
          id?: string
          learned_data?: string | null
          priority?: number | null
          resolved_at?: string | null
          source?: string | null
          status?: string | null
          topic?: string
          user_id?: string | null
        }
        Relationships: []
      }
      lifetime_plan_config: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          lifetime_plan_count: number | null
          max_lifetime_buyers: number | null
          promotion_end_date: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          lifetime_plan_count?: number | null
          max_lifetime_buyers?: number | null
          promotion_end_date?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          lifetime_plan_count?: number | null
          max_lifetime_buyers?: number | null
          promotion_end_date?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      livestock_access: {
        Row: {
          animal_ids: string[] | null
          expires_at: string | null
          granted_at: string
          granted_to: string
          id: string
          owner_id: string
          permissions: NonNullable<Json>
          revoked_at: string | null
          role: string
        }
        ComputedFields: never
        Insert: {
          animal_ids?: string[] | null
          expires_at?: string | null
          granted_at?: string
          granted_to: string
          id?: string
          owner_id: string
          permissions?: NonNullable<Json>
          revoked_at?: string | null
          role?: string
        }
        Update: {
          animal_ids?: string[] | null
          expires_at?: string | null
          granted_at?: string
          granted_to?: string
          id?: string
          owner_id?: string
          permissions?: NonNullable<Json>
          revoked_at?: string | null
          role?: string
        }
        Relationships: []
      }
      livestock_animals: {
        Row: {
          acquisition_date: string | null
          acquisition_method: string | null
          animal_id: string
          birth_date: string | null
          breed: string | null
          color_markings: string | null
          created_at: string
          id: string
          metadata: Json | null
          name: string | null
          notes: string | null
          owner_id: string
          photo_url: string | null
          sex: string | null
          species: string
          status: string
          tag_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acquisition_date?: string | null
          acquisition_method?: string | null
          animal_id: string
          birth_date?: string | null
          breed?: string | null
          color_markings?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          name?: string | null
          notes?: string | null
          owner_id: string
          photo_url?: string | null
          sex?: string | null
          species: string
          status?: string
          tag_id?: string | null
          updated_at?: string
        }
        Update: {
          acquisition_date?: string | null
          acquisition_method?: string | null
          animal_id?: string
          birth_date?: string | null
          breed?: string | null
          color_markings?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          name?: string | null
          notes?: string | null
          owner_id?: string
          photo_url?: string | null
          sex?: string | null
          species?: string
          status?: string
          tag_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      livestock_device_logs: {
        Row: {
          created_at: string | null
          device_id: string
          event_type: string
          id: string
          payload: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          device_id: string
          event_type: string
          id?: string
          payload?: Json | null
        }
        Update: {
          created_at?: string | null
          device_id?: string
          event_type?: string
          id?: string
          payload?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "livestock_device_logs_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "livestock_devices"
            referencedColumns: ["id"]
          },
        ]
      }
      livestock_devices: {
        Row: {
          created_at: string | null
          device_name: string
          device_token: string
          device_type: string | null
          id: string
          last_heartbeat: string | null
          metadata: Json | null
          owner_id: string
          status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          device_name: string
          device_token: string
          device_type?: string | null
          id?: string
          last_heartbeat?: string | null
          metadata?: Json | null
          owner_id: string
          status?: string | null
        }
        Update: {
          created_at?: string | null
          device_name?: string
          device_token?: string
          device_type?: string | null
          id?: string
          last_heartbeat?: string | null
          metadata?: Json | null
          owner_id?: string
          status?: string | null
        }
        Relationships: []
      }
      livestock_health_records: {
        Row: {
          administered_by: string | null
          animal_id: string
          cost: number | null
          created_at: string
          description: string | null
          dosage: string | null
          follow_up_date: string | null
          id: string
          medication: string | null
          record_type: string
          recorded_at: string
          title: string
          vet_name: string | null
        }
        ComputedFields: never
        Insert: {
          administered_by?: string | null
          animal_id: string
          cost?: number | null
          created_at?: string
          description?: string | null
          dosage?: string | null
          follow_up_date?: string | null
          id?: string
          medication?: string | null
          record_type: string
          recorded_at?: string
          title: string
          vet_name?: string | null
        }
        Update: {
          administered_by?: string | null
          animal_id?: string
          cost?: number | null
          created_at?: string
          description?: string | null
          dosage?: string | null
          follow_up_date?: string | null
          id?: string
          medication?: string | null
          record_type?: string
          recorded_at?: string
          title?: string
          vet_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "livestock_health_records_animal_id_fkey"
            columns: ["animal_id"]
            isOneToOne: false
            referencedRelation: "livestock_animals"
            referencedColumns: ["id"]
          },
        ]
      }
      livestock_notes: {
        Row: {
          animal_id: string
          author_id: string
          content: string
          created_at: string
          id: string
          note_type: string | null
        }
        ComputedFields: never
        Insert: {
          animal_id: string
          author_id: string
          content: string
          created_at?: string
          id?: string
          note_type?: string | null
        }
        Update: {
          animal_id?: string
          author_id?: string
          content?: string
          created_at?: string
          id?: string
          note_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "livestock_notes_animal_id_fkey"
            columns: ["animal_id"]
            isOneToOne: false
            referencedRelation: "livestock_animals"
            referencedColumns: ["id"]
          },
        ]
      }
      livestock_production: {
        Row: {
          animal_id: string
          id: string
          notes: string | null
          production_type: string
          quality_grade: string | null
          quantity: number
          recorded_at: string
          recorded_by: string
          unit: string
        }
        ComputedFields: never
        Insert: {
          animal_id: string
          id?: string
          notes?: string | null
          production_type: string
          quality_grade?: string | null
          quantity: number
          recorded_at?: string
          recorded_by: string
          unit?: string
        }
        Update: {
          animal_id?: string
          id?: string
          notes?: string | null
          production_type?: string
          quality_grade?: string | null
          quantity?: number
          recorded_at?: string
          recorded_by?: string
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "livestock_production_animal_id_fkey"
            columns: ["animal_id"]
            isOneToOne: false
            referencedRelation: "livestock_animals"
            referencedColumns: ["id"]
          },
        ]
      }
      livestock_public_health_records: {
        Row: {
          animal_id: string
          category: string
          created_at: string
          event_date: string | null
          id: string
          is_active: boolean
          next_due_date: string | null
          owner_id: string
          public_summary: string | null
          public_title: string
          source_health_record_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          animal_id: string
          category: string
          created_at?: string
          event_date?: string | null
          id?: string
          is_active?: boolean
          next_due_date?: string | null
          owner_id: string
          public_summary?: string | null
          public_title: string
          source_health_record_id?: string | null
          updated_at?: string
        }
        Update: {
          animal_id?: string
          category?: string
          created_at?: string
          event_date?: string | null
          id?: string
          is_active?: boolean
          next_due_date?: string | null
          owner_id?: string
          public_summary?: string | null
          public_title?: string
          source_health_record_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "livestock_public_health_records_animal_id_fkey"
            columns: ["animal_id"]
            isOneToOne: false
            referencedRelation: "livestock_animals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "livestock_public_health_records_source_health_record_id_fkey"
            columns: ["source_health_record_id"]
            isOneToOne: false
            referencedRelation: "livestock_health_records"
            referencedColumns: ["id"]
          },
        ]
      }
      livestock_public_profiles: {
        Row: {
          animal_id: string
          color_markings: string | null
          created_at: string
          emergency_instructions: string | null
          id: string
          last_seen_general_area: string | null
          lost_status: string
          owner_id: string
          preferred_contact_method: string | null
          public_email: string | null
          public_enabled: boolean
          public_owner_name: string | null
          public_phone: string | null
          show_birth_date: boolean
          show_breed: boolean
          show_color_markings: boolean
          show_health_alerts: boolean
          show_name: boolean
          show_owner_contact: boolean
          show_photo: boolean
          show_sex: boolean
          show_species: boolean
          show_vaccinations: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          animal_id: string
          color_markings?: string | null
          created_at?: string
          emergency_instructions?: string | null
          id?: string
          last_seen_general_area?: string | null
          lost_status?: string
          owner_id: string
          preferred_contact_method?: string | null
          public_email?: string | null
          public_enabled?: boolean
          public_owner_name?: string | null
          public_phone?: string | null
          show_birth_date?: boolean
          show_breed?: boolean
          show_color_markings?: boolean
          show_health_alerts?: boolean
          show_name?: boolean
          show_owner_contact?: boolean
          show_photo?: boolean
          show_sex?: boolean
          show_species?: boolean
          show_vaccinations?: boolean
          updated_at?: string
        }
        Update: {
          animal_id?: string
          color_markings?: string | null
          created_at?: string
          emergency_instructions?: string | null
          id?: string
          last_seen_general_area?: string | null
          lost_status?: string
          owner_id?: string
          preferred_contact_method?: string | null
          public_email?: string | null
          public_enabled?: boolean
          public_owner_name?: string | null
          public_phone?: string | null
          show_birth_date?: boolean
          show_breed?: boolean
          show_color_markings?: boolean
          show_health_alerts?: boolean
          show_name?: boolean
          show_owner_contact?: boolean
          show_photo?: boolean
          show_sex?: boolean
          show_species?: boolean
          show_vaccinations?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_lpp_animal"
            columns: ["animal_id"]
            isOneToOne: true
            referencedRelation: "livestock_animals"
            referencedColumns: ["id"]
          },
        ]
      }
      livestock_scan_logs: {
        Row: {
          animal_id: string | null
          card_id: string
          id: string
          ip_address: string | null
          result: string
          scanned_at: string
          scanned_by: string
        }
        ComputedFields: never
        Insert: {
          animal_id?: string | null
          card_id: string
          id?: string
          ip_address?: string | null
          result: string
          scanned_at?: string
          scanned_by: string
        }
        Update: {
          animal_id?: string | null
          card_id?: string
          id?: string
          ip_address?: string | null
          result?: string
          scanned_at?: string
          scanned_by?: string
        }
        Relationships: []
      }
      livestock_tag_pool: {
        Row: {
          assigned_at: string | null
          assigned_by: string | null
          assigned_to_animal: string | null
          created_at: string
          id: string
          nfc_locked: boolean | null
          nfc_written_at: string | null
          nfc_written_by: string | null
          status: string
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string | null
          assigned_by?: string | null
          assigned_to_animal?: string | null
          created_at?: string
          id?: string
          nfc_locked?: boolean | null
          nfc_written_at?: string | null
          nfc_written_by?: string | null
          status?: string
          tag_id: string
        }
        Update: {
          assigned_at?: string | null
          assigned_by?: string | null
          assigned_to_animal?: string | null
          created_at?: string
          id?: string
          nfc_locked?: boolean | null
          nfc_written_at?: string | null
          nfc_written_by?: string | null
          status?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "livestock_tag_pool_assigned_to_animal_fkey"
            columns: ["assigned_to_animal"]
            isOneToOne: false
            referencedRelation: "livestock_animals"
            referencedColumns: ["id"]
          },
        ]
      }
      livestock_tags: {
        Row: {
          activated_at: string | null
          animal_id: string
          created_at: string
          deactivated_at: string | null
          id: string
          is_primary: boolean | null
          tag_location: string | null
          tag_number: string
          tag_type: string
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          animal_id: string
          created_at?: string
          deactivated_at?: string | null
          id?: string
          is_primary?: boolean | null
          tag_location?: string | null
          tag_number: string
          tag_type?: string
        }
        Update: {
          activated_at?: string | null
          animal_id?: string
          created_at?: string
          deactivated_at?: string | null
          id?: string
          is_primary?: boolean | null
          tag_location?: string | null
          tag_number?: string
          tag_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "livestock_tags_animal_id_fkey"
            columns: ["animal_id"]
            isOneToOne: false
            referencedRelation: "livestock_animals"
            referencedColumns: ["id"]
          },
        ]
      }
      livestock_transfers: {
        Row: {
          animal_id: string
          created_at: string
          from_owner: string
          id: string
          notes: string | null
          price: number | null
          status: string
          to_owner: string
          transfer_date: string
        }
        ComputedFields: never
        Insert: {
          animal_id: string
          created_at?: string
          from_owner: string
          id?: string
          notes?: string | null
          price?: number | null
          status?: string
          to_owner: string
          transfer_date?: string
        }
        Update: {
          animal_id?: string
          created_at?: string
          from_owner?: string
          id?: string
          notes?: string | null
          price?: number | null
          status?: string
          to_owner?: string
          transfer_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "livestock_transfers_animal_id_fkey"
            columns: ["animal_id"]
            isOneToOne: false
            referencedRelation: "livestock_animals"
            referencedColumns: ["id"]
          },
        ]
      }
      livestock_weights: {
        Row: {
          animal_id: string
          id: string
          notes: string | null
          recorded_at: string
          recorded_by: string
          weight_lbs: number
        }
        ComputedFields: never
        Insert: {
          animal_id: string
          id?: string
          notes?: string | null
          recorded_at?: string
          recorded_by: string
          weight_lbs: number
        }
        Update: {
          animal_id?: string
          id?: string
          notes?: string | null
          recorded_at?: string
          recorded_by?: string
          weight_lbs?: number
        }
        Relationships: [
          {
            foreignKeyName: "livestock_weights_animal_id_fkey"
            columns: ["animal_id"]
            isOneToOne: false
            referencedRelation: "livestock_animals"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_auto_post_queue: {
        Row: {
          attempts: number
          caption: string
          created_at: string
          error: string | null
          id: string
          media_url: string | null
          posted_at: string | null
          privacy_level: string
          scheduled_for: string
          source: string
          source_id: string | null
          status: string
          tiktok_post_url: string | null
          tiktok_publish_id: string | null
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          caption: string
          created_at?: string
          error?: string | null
          id?: string
          media_url?: string | null
          posted_at?: string | null
          privacy_level?: string
          scheduled_for?: string
          source: string
          source_id?: string | null
          status?: string
          tiktok_post_url?: string | null
          tiktok_publish_id?: string | null
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          attempts?: number
          caption?: string
          created_at?: string
          error?: string | null
          id?: string
          media_url?: string | null
          posted_at?: string | null
          privacy_level?: string
          scheduled_for?: string
          source?: string
          source_id?: string | null
          status?: string
          tiktok_post_url?: string | null
          tiktok_publish_id?: string | null
          updated_at?: string
          video_url?: string | null
        }
        Relationships: []
      }
      media_generations: {
        Row: {
          character_ids: string[] | null
          created_at: string | null
          id: string
          output_path: string | null
          output_type: string
          output_url: string | null
          prompt: string
          status: string | null
          style: string | null
          unified_prompt: string | null
          user_id: string
          visual_settings: Json | null
        }
        ComputedFields: never
        Insert: {
          character_ids?: string[] | null
          created_at?: string | null
          id?: string
          output_path?: string | null
          output_type?: string
          output_url?: string | null
          prompt: string
          status?: string | null
          style?: string | null
          unified_prompt?: string | null
          user_id: string
          visual_settings?: Json | null
        }
        Update: {
          character_ids?: string[] | null
          created_at?: string | null
          id?: string
          output_path?: string | null
          output_type?: string
          output_url?: string | null
          prompt?: string
          status?: string | null
          style?: string | null
          unified_prompt?: string | null
          user_id?: string
          visual_settings?: Json | null
        }
        Relationships: []
      }
      messages: {
        Row: {
          created_at: string
          id: string
          room_id: string
          text: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          room_id: string
          text: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          room_id?: string
          text?: string
          user_id?: string
        }
        Relationships: []
      }
      money_split_history: {
        Row: {
          cash_bills: Json | null
          created_at: string
          id: string
          income: number
          pct: NonNullable<Json>
          period: string
          ts: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cash_bills?: Json | null
          created_at?: string
          id?: string
          income: number
          pct: NonNullable<Json>
          period: string
          ts?: string
          user_id: string
        }
        Update: {
          cash_bills?: Json | null
          created_at?: string
          id?: string
          income?: number
          pct?: NonNullable<Json>
          period?: string
          ts?: string
          user_id?: string
        }
        Relationships: []
      }
      money_split_meal_plans: {
        Row: {
          budget: number
          created_at: string
          household_size: number
          id: string
          notes: string | null
          plan: NonNullable<Json>
          updated_at: string
          user_id: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          budget: number
          created_at?: string
          household_size?: number
          id?: string
          notes?: string | null
          plan: NonNullable<Json>
          updated_at?: string
          user_id: string
          week_start: string
        }
        Update: {
          budget?: number
          created_at?: string
          household_size?: number
          id?: string
          notes?: string | null
          plan?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          week_start?: string
        }
        Relationships: []
      }
      money_split_state: {
        Row: {
          cash_bills: NonNullable<Json>
          envelopes: NonNullable<Json>
          income: number
          pct: NonNullable<Json>
          period: string
          round_mode: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cash_bills?: NonNullable<Json>
          envelopes?: NonNullable<Json>
          income?: number
          pct?: NonNullable<Json>
          period?: string
          round_mode?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cash_bills?: NonNullable<Json>
          envelopes?: NonNullable<Json>
          income?: number
          pct?: NonNullable<Json>
          period?: string
          round_mode?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      money_split_txns: {
        Row: {
          amount: number
          bucket: string
          created_at: string
          id: string
          note: string | null
          ts: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          bucket: string
          created_at?: string
          id?: string
          note?: string | null
          ts?: string
          user_id: string
        }
        Update: {
          amount?: number
          bucket?: string
          created_at?: string
          id?: string
          note?: string | null
          ts?: string
          user_id?: string
        }
        Relationships: []
      }
      music_tracks: {
        Row: {
          audio_url: string | null
          bpm: number | null
          created_at: string
          duration_seconds: number | null
          error_message: string | null
          genre: string | null
          id: string
          metadata: Json | null
          mood: string | null
          prompt: string | null
          source_audio_url: string | null
          status: string
          title: string
          track_type: string
          updated_at: string
          user_id: string
          voice_profile_id: string | null
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          bpm?: number | null
          created_at?: string
          duration_seconds?: number | null
          error_message?: string | null
          genre?: string | null
          id?: string
          metadata?: Json | null
          mood?: string | null
          prompt?: string | null
          source_audio_url?: string | null
          status?: string
          title?: string
          track_type?: string
          updated_at?: string
          user_id: string
          voice_profile_id?: string | null
        }
        Update: {
          audio_url?: string | null
          bpm?: number | null
          created_at?: string
          duration_seconds?: number | null
          error_message?: string | null
          genre?: string | null
          id?: string
          metadata?: Json | null
          mood?: string | null
          prompt?: string | null
          source_audio_url?: string | null
          status?: string
          title?: string
          track_type?: string
          updated_at?: string
          user_id?: string
          voice_profile_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "music_tracks_voice_profile_id_fkey"
            columns: ["voice_profile_id"]
            isOneToOne: false
            referencedRelation: "voice_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          created_at: string | null
          id: string
          product_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          product_name: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          product_name?: string
          user_id?: string
        }
        Relationships: []
      }
      owner_passphrases: {
        Row: {
          action_type: string
          created_at: string
          enabled: boolean
          id: string
          label: string
          last_used_at: string | null
          passphrase_hash: string
          payload: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          created_at?: string
          enabled?: boolean
          id?: string
          label: string
          last_used_at?: string | null
          passphrase_hash: string
          payload?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          action_type?: string
          created_at?: string
          enabled?: boolean
          id?: string
          label?: string
          last_used_at?: string | null
          passphrase_hash?: string
          payload?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pc_events: {
        Row: {
          created_at: string
          event_type: string
          id: string
          payload: NonNullable<Json>
          source_label: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          payload?: NonNullable<Json>
          source_label?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          payload?: NonNullable<Json>
          source_label?: string | null
          user_id?: string
        }
        Relationships: []
      }
      pc_ingest_tokens: {
        Row: {
          created_at: string
          id: string
          label: string | null
          last_used_at: string | null
          revoked_at: string | null
          token_hash: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label?: string | null
          last_used_at?: string | null
          revoked_at?: string | null
          token_hash: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          label?: string | null
          last_used_at?: string | null
          revoked_at?: string | null
          token_hash?: string
          user_id?: string
        }
        Relationships: []
      }
      pc_links: {
        Row: {
          agent_token: string
          agent_url: string
          created_at: string
          label: string | null
          last_seen: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_token: string
          agent_url: string
          created_at?: string
          label?: string | null
          last_seen?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_token?: string
          agent_url?: string
          created_at?: string
          label?: string | null
          last_seen?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pc_outbox: {
        Row: {
          command: string
          created_at: string
          delivered_at: string | null
          id: string
          payload: NonNullable<Json>
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          command: string
          created_at?: string
          delivered_at?: string | null
          id?: string
          payload?: NonNullable<Json>
          status?: string
          user_id: string
        }
        Update: {
          command?: string
          created_at?: string
          delivered_at?: string | null
          id?: string
          payload?: NonNullable<Json>
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      pending_tasks: {
        Row: {
          created_at: string | null
          detected_from: string | null
          id: string
          remind_after: string | null
          status: string | null
          task_description: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          detected_from?: string | null
          id?: string
          remind_after?: string | null
          status?: string | null
          task_description: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          detected_from?: string | null
          id?: string
          remind_after?: string | null
          status?: string | null
          task_description?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      personal_loans: {
        Row: {
          amount_paid: number
          borrower_contact: string | null
          borrower_name: string
          created_at: string
          id: string
          interest_rate: number
          invoice_number: string
          notes: string | null
          owner_id: string
          principal: number
          start_date: string
          status: string
          term_months: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number
          borrower_contact?: string | null
          borrower_name: string
          created_at?: string
          id?: string
          interest_rate?: number
          invoice_number?: string
          notes?: string | null
          owner_id: string
          principal: number
          start_date?: string
          status?: string
          term_months?: number
          updated_at?: string
        }
        Update: {
          amount_paid?: number
          borrower_contact?: string | null
          borrower_name?: string
          created_at?: string
          id?: string
          interest_rate?: number
          invoice_number?: string
          notes?: string | null
          owner_id?: string
          principal?: number
          start_date?: string
          status?: string
          term_months?: number
          updated_at?: string
        }
        Relationships: []
      }
      plan_configurations: {
        Row: {
          created_at: string
          features: NonNullable<Json>
          id: string
          is_active: boolean
          lifetime_access: boolean | null
          limits: NonNullable<Json>
          plan_display_name: string
          plan_name: string
          price_monthly: number
          sort_order: number
          stripe_price_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          features?: NonNullable<Json>
          id?: string
          is_active?: boolean
          lifetime_access?: boolean | null
          limits?: NonNullable<Json>
          plan_display_name: string
          plan_name: string
          price_monthly?: number
          sort_order?: number
          stripe_price_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          features?: NonNullable<Json>
          id?: string
          is_active?: boolean
          lifetime_access?: boolean | null
          limits?: NonNullable<Json>
          plan_display_name?: string
          plan_name?: string
          price_monthly?: number
          sort_order?: number
          stripe_price_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      platform_subscriptions: {
        Row: {
          created_at: string
          email: string
          external_platform_user_id: string | null
          features_unlocked: Json | null
          id: string
          last_sync_at: string | null
          plan_name: string
          platform_name: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          sync_error: string | null
          sync_status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          external_platform_user_id?: string | null
          features_unlocked?: Json | null
          id?: string
          last_sync_at?: string | null
          plan_name: string
          platform_name?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          sync_error?: string | null
          sync_status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          external_platform_user_id?: string | null
          features_unlocked?: Json | null
          id?: string
          last_sync_at?: string | null
          plan_name?: string
          platform_name?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          sync_error?: string | null
          sync_status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pos_sales: {
        Row: {
          amount_cents: number
          checkout_url: string | null
          created_at: string
          currency: string
          customer_email: string | null
          customer_name: string | null
          id: string
          item_label: string
          method: string
          notes: string | null
          payment_intent_id: string | null
          quantity: number
          reader_id: string | null
          status: string
          unit_price_cents: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number
          checkout_url?: string | null
          created_at?: string
          currency?: string
          customer_email?: string | null
          customer_name?: string | null
          id?: string
          item_label?: string
          method?: string
          notes?: string | null
          payment_intent_id?: string | null
          quantity?: number
          reader_id?: string | null
          status?: string
          unit_price_cents?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_cents?: number
          checkout_url?: string | null
          created_at?: string
          currency?: string
          customer_email?: string | null
          customer_name?: string | null
          id?: string
          item_label?: string
          method?: string
          notes?: string | null
          payment_intent_id?: string | null
          quantity?: number
          reader_id?: string | null
          status?: string
          unit_price_cents?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pos_transactions: {
        Row: {
          created_at: string
          customer_email: string | null
          customer_name: string
          customer_phone: string | null
          id: string
          items: NonNullable<Json>
          metadata: Json | null
          payment_method: string
          seller_id: string | null
          status: string
          subtotal_cents: number
          tax_cents: number
          total_cents: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_email?: string | null
          customer_name: string
          customer_phone?: string | null
          id?: string
          items?: NonNullable<Json>
          metadata?: Json | null
          payment_method?: string
          seller_id?: string | null
          status?: string
          subtotal_cents?: number
          tax_cents?: number
          total_cents?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_email?: string | null
          customer_name?: string
          customer_phone?: string | null
          id?: string
          items?: NonNullable<Json>
          metadata?: Json | null
          payment_method?: string
          seller_id?: string | null
          status?: string
          subtotal_cents?: number
          tax_cents?: number
          total_cents?: number
          updated_at?: string
        }
        Relationships: []
      }
      prices: {
        Row: {
          active: boolean
          created_at: string | null
          currency: string
          description: string | null
          id: string
          interval: string | null
          interval_count: number | null
          metadata: Json | null
          product_id: string
          trial_period_days: number | null
          type: string
          unit_amount: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string | null
          currency: string
          description?: string | null
          id: string
          interval?: string | null
          interval_count?: number | null
          metadata?: Json | null
          product_id: string
          trial_period_days?: number | null
          type: string
          unit_amount?: number | null
          updated_at?: string | null
        }
        Update: {
          active?: boolean
          created_at?: string | null
          currency?: string
          description?: string | null
          id?: string
          interval?: string | null
          interval_count?: number | null
          metadata?: Json | null
          product_id?: string
          trial_period_days?: number | null
          type?: string
          unit_amount?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_ideas: {
        Row: {
          category: string | null
          created_at: string | null
          created_by: string
          description: string | null
          est_cost: number | null
          id: string
          is_patented: boolean | null
          is_public: boolean | null
          materials: Json | null
          notes: string | null
          production_quantity: number
          sell_price: number | null
          status: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          created_by: string
          description?: string | null
          est_cost?: number | null
          id?: string
          is_patented?: boolean | null
          is_public?: boolean | null
          materials?: Json | null
          notes?: string | null
          production_quantity?: number
          sell_price?: number | null
          status?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          created_by?: string
          description?: string | null
          est_cost?: number | null
          id?: string
          is_patented?: boolean | null
          is_public?: boolean | null
          materials?: Json | null
          notes?: string | null
          production_quantity?: number
          sell_price?: number | null
          status?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      products: {
        Row: {
          active: boolean
          created_at: string | null
          description: string | null
          id: string
          image: string | null
          metadata: Json | null
          name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string | null
          description?: string | null
          id: string
          image?: string | null
          metadata?: Json | null
          name: string
          updated_at?: string | null
        }
        Update: {
          active?: boolean
          created_at?: string | null
          description?: string | null
          id?: string
          image?: string | null
          metadata?: Json | null
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          chat_tokens_limit: number | null
          created_at: string | null
          current_plan: string | null
          display_name: string | null
          file_upload_mb_limit: number | null
          id: string
          max_api_keys: number | null
          max_projects: number | null
          memory_enabled: boolean | null
          onboarding_completed_at: string | null
          onboarding_step: number
          plus_access: boolean | null
          plus_features: Json | null
          plus_subscription_start_date: string | null
          plus_subscription_status: string | null
          plus_tier: string | null
          pro_access: boolean | null
          public_profile_enabled: boolean
          role: string | null
          special_date: string | null
          status: string | null
          stripe_customer_id: string | null
          stripe_plus_customer_id: string | null
          stripe_plus_subscription_id: string | null
          stripe_subscription_id: string | null
          stripe_subscription_status: string | null
          subscription_end_date: string | null
          subscription_start_date: string | null
          subscription_tier: string | null
          tier: string | null
          tier_features: string[] | null
          tts_limit: number | null
          user_id: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          chat_tokens_limit?: number | null
          created_at?: string | null
          current_plan?: string | null
          display_name?: string | null
          file_upload_mb_limit?: number | null
          id?: string
          max_api_keys?: number | null
          max_projects?: number | null
          memory_enabled?: boolean | null
          onboarding_completed_at?: string | null
          onboarding_step?: number
          plus_access?: boolean | null
          plus_features?: Json | null
          plus_subscription_start_date?: string | null
          plus_subscription_status?: string | null
          plus_tier?: string | null
          pro_access?: boolean | null
          public_profile_enabled?: boolean
          role?: string | null
          special_date?: string | null
          status?: string | null
          stripe_customer_id?: string | null
          stripe_plus_customer_id?: string | null
          stripe_plus_subscription_id?: string | null
          stripe_subscription_id?: string | null
          stripe_subscription_status?: string | null
          subscription_end_date?: string | null
          subscription_start_date?: string | null
          subscription_tier?: string | null
          tier?: string | null
          tier_features?: string[] | null
          tts_limit?: number | null
          user_id: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          chat_tokens_limit?: number | null
          created_at?: string | null
          current_plan?: string | null
          display_name?: string | null
          file_upload_mb_limit?: number | null
          id?: string
          max_api_keys?: number | null
          max_projects?: number | null
          memory_enabled?: boolean | null
          onboarding_completed_at?: string | null
          onboarding_step?: number
          plus_access?: boolean | null
          plus_features?: Json | null
          plus_subscription_start_date?: string | null
          plus_subscription_status?: string | null
          plus_tier?: string | null
          pro_access?: boolean | null
          public_profile_enabled?: boolean
          role?: string | null
          special_date?: string | null
          status?: string | null
          stripe_customer_id?: string | null
          stripe_plus_customer_id?: string | null
          stripe_plus_subscription_id?: string | null
          stripe_subscription_id?: string | null
          stripe_subscription_status?: string | null
          subscription_end_date?: string | null
          subscription_start_date?: string | null
          subscription_tier?: string | null
          tier?: string | null
          tier_features?: string[] | null
          tts_limit?: number | null
          user_id?: string
          username?: string | null
        }
        Relationships: []
      }
      project_members: {
        Row: {
          id: string
          joined_at: string | null
          project_id: string
          role: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          joined_at?: string | null
          project_id: string
          role?: string | null
          user_id: string
        }
        Update: {
          id?: string
          joined_at?: string | null
          project_id?: string
          role?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_members_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      promo_video_library: {
        Row: {
          active: boolean
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          last_used_at: string | null
          times_used: number
          topic_tag: string
          video_url: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          last_used_at?: string | null
          times_used?: number
          topic_tag?: string
          video_url: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          last_used_at?: string | null
          times_used?: number
          topic_tag?: string
          video_url?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          device_label: string | null
          enabled: boolean
          endpoint: string
          id: string
          p256dh: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          device_label?: string | null
          enabled?: boolean
          endpoint: string
          id?: string
          p256dh: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          device_label?: string | null
          enabled?: boolean
          endpoint?: string
          id?: string
          p256dh?: string
          user_id?: string
        }
        Relationships: []
      }
      rag_chunks: {
        Row: {
          chunk_index: number
          content: string
          created_at: string
          embedding: string
          id: string
          metadata: NonNullable<Json>
          source_id: string
          token_estimate: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chunk_index: number
          content: string
          created_at?: string
          embedding: string
          id?: string
          metadata?: NonNullable<Json>
          source_id: string
          token_estimate?: number | null
          user_id: string
        }
        Update: {
          chunk_index?: number
          content?: string
          created_at?: string
          embedding?: string
          id?: string
          metadata?: NonNullable<Json>
          source_id?: string
          token_estimate?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rag_chunks_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "rag_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      rag_sources: {
        Row: {
          content_hash: string | null
          created_at: string
          id: string
          is_active: boolean
          metadata: NonNullable<Json>
          source_type: string
          source_uri: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content_hash?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          source_type?: string
          source_uri?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content_hash?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          source_type?: string
          source_uri?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      receipts: {
        Row: {
          amount: number
          category: string
          created_at: string
          id: string
          image_path: string | null
          image_url: string | null
          notes: string | null
          receipt_date: string
          store_name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: string
          created_at?: string
          id?: string
          image_path?: string | null
          image_url?: string | null
          notes?: string | null
          receipt_date?: string
          store_name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          id?: string
          image_path?: string | null
          image_url?: string | null
          notes?: string | null
          receipt_date?: string
          store_name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      referral_codes: {
        Row: {
          code: string
          created_at: string
          id: string
          reward_credits: number
          user_id: string
          uses_count: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          reward_credits?: number
          user_id: string
          uses_count?: number
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          reward_credits?: number
          user_id?: string
          uses_count?: number
        }
        Relationships: []
      }
      referrals: {
        Row: {
          code_used: string
          created_at: string
          id: string
          invitee_id: string
          invitee_subscribed: boolean
          inviter_id: string
          reward_granted: boolean
        }
        ComputedFields: never
        Insert: {
          code_used: string
          created_at?: string
          id?: string
          invitee_id: string
          invitee_subscribed?: boolean
          inviter_id: string
          reward_granted?: boolean
        }
        Update: {
          code_used?: string
          created_at?: string
          id?: string
          invitee_id?: string
          invitee_subscribed?: boolean
          inviter_id?: string
          reward_granted?: boolean
        }
        Relationships: []
      }
      relationship_milestones: {
        Row: {
          id: string
          initiator: string | null
          milestone_date: string
          milestone_type: string
          note: string | null
          response: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          initiator?: string | null
          milestone_date: string
          milestone_type: string
          note?: string | null
          response?: string | null
          user_id?: string | null
        }
        Update: {
          id?: string
          initiator?: string | null
          milestone_date?: string
          milestone_type?: string
          note?: string | null
          response?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "relationship_milestones_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      room_members: {
        Row: {
          room_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          room_id: string
          user_id: string
        }
        Update: {
          room_id?: string
          user_id?: string
        }
        Relationships: []
      }
      savanaa_chats: {
        Row: {
          created_at: string | null
          id: string
          message: string
          speaker: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          message: string
          speaker: string
        }
        Update: {
          created_at?: string | null
          id?: string
          message?: string
          speaker?: string
        }
        Relationships: []
      }
      saved_server_secrets: {
        Row: {
          created_at: string
          encrypted_password: string
          iv: string
          server_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          encrypted_password: string
          iv: string
          server_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          encrypted_password?: string
          iv?: string
          server_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_server_secrets_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: true
            referencedRelation: "saved_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_servers: {
        Row: {
          agent_installed: boolean
          created_at: string
          host: string
          id: string
          last_seen_at: string | null
          nickname: string
          notes: string | null
          owner_id: string
          port: number
          updated_at: string
          username: string
        }
        ComputedFields: never
        Insert: {
          agent_installed?: boolean
          created_at?: string
          host: string
          id?: string
          last_seen_at?: string | null
          nickname: string
          notes?: string | null
          owner_id: string
          port?: number
          updated_at?: string
          username: string
        }
        Update: {
          agent_installed?: boolean
          created_at?: string
          host?: string
          id?: string
          last_seen_at?: string | null
          nickname?: string
          notes?: string | null
          owner_id?: string
          port?: number
          updated_at?: string
          username?: string
        }
        Relationships: []
      }
      seo_guides: {
        Row: {
          category: string
          content: string
          generated_at: string
          id: string
          meta_description: string | null
          published: boolean
          slug: string
          title: string
          updated_at: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          category: string
          content: string
          generated_at?: string
          id?: string
          meta_description?: string | null
          published?: boolean
          slug: string
          title: string
          updated_at?: string
          view_count?: number
        }
        Update: {
          category?: string
          content?: string
          generated_at?: string
          id?: string
          meta_description?: string | null
          published?: boolean
          slug?: string
          title?: string
          updated_at?: string
          view_count?: number
        }
        Relationships: []
      }
      server_commands: {
        Row: {
          command: string
          created_at: string
          id: string
          label: string
          owner_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          command: string
          created_at?: string
          id?: string
          label: string
          owner_id: string
          sort_order?: number
        }
        Update: {
          command?: string
          created_at?: string
          id?: string
          label?: string
          owner_id?: string
          sort_order?: number
        }
        Relationships: []
      }
      server_pairing_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string
          owner_id: string
          redeemed: boolean
          redeemed_server_id: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at?: string
          owner_id: string
          redeemed?: boolean
          redeemed_server_id?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string
          owner_id?: string
          redeemed?: boolean
          redeemed_server_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "server_pairing_codes_redeemed_server_id_fkey"
            columns: ["redeemed_server_id"]
            isOneToOne: false
            referencedRelation: "saved_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      share_unlocks: {
        Row: {
          feature_key: string
          id: string
          share_platform: string | null
          unlocked_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          feature_key: string
          id?: string
          share_platform?: string | null
          unlocked_at?: string
          user_id: string
        }
        Update: {
          feature_key?: string
          id?: string
          share_platform?: string | null
          unlocked_at?: string
          user_id?: string
        }
        Relationships: []
      }
      sms_log: {
        Row: {
          body: string
          created_at: string
          error: string | null
          id: string
          status: string
          to_number: string
          twilio_sid: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          error?: string | null
          id?: string
          status?: string
          to_number: string
          twilio_sid?: string | null
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          error?: string | null
          id?: string
          status?: string
          to_number?: string
          twilio_sid?: string | null
          user_id?: string
        }
        Relationships: []
      }
      sms_settings: {
        Row: {
          created_at: string
          notifications_enabled: boolean
          phone_number: string
          twilio_from_number: string | null
          updated_at: string
          user_id: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          notifications_enabled?: boolean
          phone_number: string
          twilio_from_number?: string | null
          updated_at?: string
          user_id: string
          verified?: boolean
        }
        Update: {
          created_at?: string
          notifications_enabled?: boolean
          phone_number?: string
          twilio_from_number?: string | null
          updated_at?: string
          user_id?: string
          verified?: boolean
        }
        Relationships: []
      }
      snapchat_lens_analytics: {
        Row: {
          created_at: string
          id: string
          lens_name: string
          metadata: Json | null
          notes: string | null
          snapshot_date: string
          top_countries: Json | null
          top_interests: Json | null
          total_plays: number | null
          total_shares: number | null
          total_views: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lens_name: string
          metadata?: Json | null
          notes?: string | null
          snapshot_date?: string
          top_countries?: Json | null
          top_interests?: Json | null
          total_plays?: number | null
          total_shares?: number | null
          total_views?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          lens_name?: string
          metadata?: Json | null
          notes?: string | null
          snapshot_date?: string
          top_countries?: Json | null
          top_interests?: Json | null
          total_plays?: number | null
          total_shares?: number | null
          total_views?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      spending_entries: {
        Row: {
          amount: number
          category: string
          created_at: string
          group_id: string
          id: string
          note: string | null
          spent_by: string
          spent_date: string
          spent_on: string | null
          store_location: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: string
          created_at?: string
          group_id: string
          id?: string
          note?: string | null
          spent_by: string
          spent_date?: string
          spent_on?: string | null
          store_location?: string | null
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          group_id?: string
          id?: string
          note?: string | null
          spent_by?: string
          spent_date?: string
          spent_on?: string | null
          store_location?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "spending_entries_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "spending_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      spending_group_members: {
        Row: {
          display_name: string | null
          group_id: string
          id: string
          joined_at: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          display_name?: string | null
          group_id: string
          id?: string
          joined_at?: string
          role?: string
          user_id: string
        }
        Update: {
          display_name?: string | null
          group_id?: string
          id?: string
          joined_at?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "spending_group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "spending_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      spending_groups: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          id: string
          invite_code: string | null
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          invite_code?: string | null
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          invite_code?: string | null
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      store_cart_items: {
        Row: {
          created_at: string
          id: string
          product_id: string
          quantity: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          quantity?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          quantity?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      store_orders: {
        Row: {
          created_at: string
          discount: number
          id: string
          items: NonNullable<Json>
          notes: string | null
          paid_at: string | null
          payment_status: string
          shipping_address: Json | null
          status: string
          stripe_payment_intent: string | null
          stripe_session_id: string | null
          subtotal: number
          total: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          discount?: number
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          paid_at?: string | null
          payment_status?: string
          shipping_address?: Json | null
          status?: string
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          subtotal?: number
          total?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          discount?: number
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          paid_at?: string | null
          payment_status?: string
          shipping_address?: Json | null
          status?: string
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          subtotal?: number
          total?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      store_products: {
        Row: {
          category: string
          compare_at_price: number | null
          created_at: string
          created_by: string | null
          description: string | null
          free_shipping: boolean | null
          id: string
          image_url: string | null
          is_active: boolean
          is_digital: boolean
          metadata: Json | null
          price: number
          production_rate: number | null
          sku: string | null
          stock_quantity: number
          stripe_price_id: string | null
          tags: string[] | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          compare_at_price?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          free_shipping?: boolean | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          is_digital?: boolean
          metadata?: Json | null
          price?: number
          production_rate?: number | null
          sku?: string | null
          stock_quantity?: number
          stripe_price_id?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          compare_at_price?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          free_shipping?: boolean | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          is_digital?: boolean
          metadata?: Json | null
          price?: number
          production_rate?: number | null
          sku?: string | null
          stock_quantity?: number
          stripe_price_id?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      store_purchases: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          product_id: string | null
          quantity: number
          shipping_address: Json | null
          status: string
          stripe_session_id: string | null
          total_price: number
          unit_price: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          product_id?: string | null
          quantity?: number
          shipping_address?: Json | null
          status?: string
          stripe_session_id?: string | null
          total_price: number
          unit_price: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          product_id?: string | null
          quantity?: number
          shipping_address?: Json | null
          status?: string
          stripe_session_id?: string | null
          total_price?: number
          unit_price?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "store_purchases_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "store_products"
            referencedColumns: ["id"]
          },
        ]
      }
      store_reviews: {
        Row: {
          body: string | null
          created_at: string | null
          id: string
          order_id: string | null
          product_id: string
          rating: number
          title: string | null
          updated_at: string | null
          user_id: string
          verified_purchase: boolean | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string | null
          id?: string
          order_id?: string | null
          product_id: string
          rating: number
          title?: string | null
          updated_at?: string | null
          user_id: string
          verified_purchase?: boolean | null
        }
        Update: {
          body?: string | null
          created_at?: string | null
          id?: string
          order_id?: string | null
          product_id?: string
          rating?: number
          title?: string | null
          updated_at?: string | null
          user_id?: string
          verified_purchase?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "store_reviews_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "store_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "store_reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "store_products"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          cancel_at: string | null
          cancel_at_period_end: boolean
          canceled_at: string | null
          created: string
          current_period_end: string
          current_period_start: string
          ended_at: string | null
          id: string
          metadata: Json | null
          price_id: string
          quantity: number
          status: string
          trial_end: string | null
          trial_start: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at?: string | null
          cancel_at_period_end?: boolean
          canceled_at?: string | null
          created: string
          current_period_end: string
          current_period_start: string
          ended_at?: string | null
          id: string
          metadata?: Json | null
          price_id: string
          quantity: number
          status: string
          trial_end?: string | null
          trial_start?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancel_at?: string | null
          cancel_at_period_end?: boolean
          canceled_at?: string | null
          created?: string
          current_period_end?: string
          current_period_start?: string
          ended_at?: string | null
          id?: string
          metadata?: Json | null
          price_id?: string
          quantity?: number
          status?: string
          trial_end?: string | null
          trial_start?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      system_announcements: {
        Row: {
          content: string
          created_at: string | null
          created_by: string | null
          ends_at: string | null
          id: string
          is_active: boolean | null
          starts_at: string | null
          title: string
          type: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          created_by?: string | null
          ends_at?: string | null
          id?: string
          is_active?: boolean | null
          starts_at?: string | null
          title: string
          type?: string | null
          updated_at?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          created_by?: string | null
          ends_at?: string | null
          id?: string
          is_active?: boolean | null
          starts_at?: string | null
          title?: string
          type?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      system_audit: {
        Row: {
          created_at: string | null
          event_description: string
          event_type: string
          id: string
          metadata: Json | null
          risk_level: string | null
          timestamp: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          event_description: string
          event_type: string
          id?: string
          metadata?: Json | null
          risk_level?: string | null
          timestamp?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          event_description?: string
          event_type?: string
          id?: string
          metadata?: Json | null
          risk_level?: string | null
          timestamp?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      system_info: {
        Row: {
          created_at: string | null
          id: number
          key: string
          updated_at: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: never
          key: string
          updated_at?: string | null
          value: NonNullable<Json>
        }
        Update: {
          created_at?: string | null
          id?: never
          key?: string
          updated_at?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      system_owners: {
        Row: {
          added_at: string | null
          email: string
          full_name: string | null
          id: string
          is_active: boolean | null
          last_login_at: string | null
          permissions: Json | null
          role: string | null
        }
        ComputedFields: never
        Insert: {
          added_at?: string | null
          email: string
          full_name?: string | null
          id?: string
          is_active?: boolean | null
          last_login_at?: string | null
          permissions?: Json | null
          role?: string | null
        }
        Update: {
          added_at?: string | null
          email?: string
          full_name?: string | null
          id?: string
          is_active?: boolean | null
          last_login_at?: string | null
          permissions?: Json | null
          role?: string | null
        }
        Relationships: []
      }
      system_status: {
        Row: {
          estimated_duration: string | null
          id: string
          maintenance_mode: boolean | null
          message: string | null
          scheduled_end: string | null
          updated_at: string | null
          updated_by: string | null
          whitelist_ips: string[] | null
        }
        ComputedFields: never
        Insert: {
          estimated_duration?: string | null
          id?: string
          maintenance_mode?: boolean | null
          message?: string | null
          scheduled_end?: string | null
          updated_at?: string | null
          updated_by?: string | null
          whitelist_ips?: string[] | null
        }
        Update: {
          estimated_duration?: string | null
          id?: string
          maintenance_mode?: boolean | null
          message?: string | null
          scheduled_end?: string | null
          updated_at?: string | null
          updated_by?: string | null
          whitelist_ips?: string[] | null
        }
        Relationships: []
      }
      tag_orders: {
        Row: {
          created_at: string | null
          customer_email: string
          customer_id: string | null
          customer_name: string | null
          id: string
          notes: string | null
          paid_at: string | null
          payment_status: string
          quantity: number
          shipping_address: Json | null
          status: string | null
          stripe_payment_intent: string | null
          stripe_session_id: string | null
          total_price: number | null
          unit_price: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          customer_email: string
          customer_id?: string | null
          customer_name?: string | null
          id?: string
          notes?: string | null
          paid_at?: string | null
          payment_status?: string
          quantity: number
          shipping_address?: Json | null
          status?: string | null
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          total_price?: number | null
          unit_price?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          customer_email?: string
          customer_id?: string | null
          customer_name?: string | null
          id?: string
          notes?: string | null
          paid_at?: string | null
          payment_status?: string
          quantity?: number
          shipping_address?: Json | null
          status?: string | null
          stripe_payment_intent?: string | null
          stripe_session_id?: string | null
          total_price?: number | null
          unit_price?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      tier_upgrade_logs: {
        Row: {
          created_at: string | null
          id: number
          new_tier: string
          old_tier: string
          stripe_event_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: never
          new_tier: string
          old_tier?: string
          stripe_event_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: never
          new_tier?: string
          old_tier?: string
          stripe_event_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      tiktok_tokens: {
        Row: {
          access_token: string
          created_at: string | null
          expires_at: string
          id: string
          refresh_token: string
          scope: string | null
          tiktok_user_id: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string | null
          expires_at: string
          id?: string
          refresh_token: string
          scope?: string | null
          tiktok_user_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          access_token?: string
          created_at?: string | null
          expires_at?: string
          id?: string
          refresh_token?: string
          scope?: string | null
          tiktok_user_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      training_inputs: {
        Row: {
          category: string | null
          content: string
          created_at: string
          id: string
          input_type: string
          is_active: boolean | null
          metadata: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content: string
          created_at?: string
          id?: string
          input_type?: string
          is_active?: boolean | null
          metadata?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          content?: string
          created_at?: string
          id?: string
          input_type?: string
          is_active?: boolean | null
          metadata?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      usage_controls: {
        Row: {
          created_at: string | null
          current_minute_requests: number | null
          daily_calculator_limit: number | null
          daily_calculator_used: number | null
          daily_doc_analysis_limit: number | null
          daily_docs_used: number | null
          daily_document_limit: number | null
          daily_document_used: number | null
          daily_image_gen_limit: number | null
          daily_images_used: number | null
          daily_tokens_limit: number | null
          daily_tokens_used: number | null
          daily_tts_limit: number | null
          daily_tts_used: number | null
          id: string
          is_suspended: boolean | null
          last_minute_reset: string | null
          last_monthly_reset: string | null
          last_reset_date: string | null
          monthly_ai_assistant_limit: number | null
          monthly_ai_assistant_used: number | null
          plan_name: string
          requests_per_minute_limit: number | null
          suspension_reason: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_minute_requests?: number | null
          daily_calculator_limit?: number | null
          daily_calculator_used?: number | null
          daily_doc_analysis_limit?: number | null
          daily_docs_used?: number | null
          daily_document_limit?: number | null
          daily_document_used?: number | null
          daily_image_gen_limit?: number | null
          daily_images_used?: number | null
          daily_tokens_limit?: number | null
          daily_tokens_used?: number | null
          daily_tts_limit?: number | null
          daily_tts_used?: number | null
          id?: string
          is_suspended?: boolean | null
          last_minute_reset?: string | null
          last_monthly_reset?: string | null
          last_reset_date?: string | null
          monthly_ai_assistant_limit?: number | null
          monthly_ai_assistant_used?: number | null
          plan_name?: string
          requests_per_minute_limit?: number | null
          suspension_reason?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          current_minute_requests?: number | null
          daily_calculator_limit?: number | null
          daily_calculator_used?: number | null
          daily_doc_analysis_limit?: number | null
          daily_docs_used?: number | null
          daily_document_limit?: number | null
          daily_document_used?: number | null
          daily_image_gen_limit?: number | null
          daily_images_used?: number | null
          daily_tokens_limit?: number | null
          daily_tokens_used?: number | null
          daily_tts_limit?: number | null
          daily_tts_used?: number | null
          id?: string
          is_suspended?: boolean | null
          last_minute_reset?: string | null
          last_monthly_reset?: string | null
          last_reset_date?: string | null
          monthly_ai_assistant_limit?: number | null
          monthly_ai_assistant_used?: number | null
          plan_name?: string
          requests_per_minute_limit?: number | null
          suspension_reason?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      usb_data_logs: {
        Row: {
          created_at: string | null
          data_payload: Json | null
          device_name: string | null
          file_name: string | null
          file_url: string | null
          id: string
          records_imported: number | null
          source_type: string
          status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          data_payload?: Json | null
          device_name?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          records_imported?: number | null
          source_type: string
          status?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          data_payload?: Json | null
          device_name?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          records_imported?: number | null
          source_type?: string
          status?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_activity_log: {
        Row: {
          created_at: string | null
          email: string | null
          first_name: string | null
          id: string
          ip_address: string | null
          last_name: string | null
          location: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          ip_address?: string | null
          last_name?: string | null
          location?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          ip_address?: string | null
          last_name?: string | null
          location?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_contacts: {
        Row: {
          email: string | null
          id: string
          name: string | null
          phone: string | null
          source: string | null
          synced_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          email?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          source?: string | null
          synced_at?: string | null
          user_id: string
        }
        Update: {
          email?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          source?: string | null
          synced_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_ffa_profiles: {
        Row: {
          chapter_id: string | null
          created_at: string | null
          graduation_year: number | null
          id: string
          is_advisor: boolean | null
          officer_role: string | null
          setup_completed: boolean | null
          state: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chapter_id?: string | null
          created_at?: string | null
          graduation_year?: number | null
          id?: string
          is_advisor?: boolean | null
          officer_role?: string | null
          setup_completed?: boolean | null
          state?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          chapter_id?: string | null
          created_at?: string | null
          graduation_year?: number | null
          id?: string
          is_advisor?: boolean | null
          officer_role?: string | null
          setup_completed?: boolean | null
          state?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_ffa_profiles_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notifications: {
        Row: {
          created_at: string | null
          data: Json | null
          id: string
          message: string | null
          read: boolean | null
          title: string
          type: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          data?: Json | null
          id?: string
          message?: string | null
          read?: boolean | null
          title: string
          type: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          data?: Json | null
          id?: string
          message?: string | null
          read?: boolean | null
          title?: string
          type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_patterns: {
        Row: {
          confidence: number | null
          created_at: string | null
          first_seen: string | null
          frequency: number | null
          id: string
          last_seen: string | null
          metadata: Json | null
          pattern_key: string
          pattern_type: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          created_at?: string | null
          first_seen?: string | null
          frequency?: number | null
          id?: string
          last_seen?: string | null
          metadata?: Json | null
          pattern_key: string
          pattern_type: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          confidence?: number | null
          created_at?: string | null
          first_seen?: string | null
          frequency?: number | null
          id?: string
          last_seen?: string | null
          metadata?: Json | null
          pattern_key?: string
          pattern_type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_preferences: {
        Row: {
          confidence: number | null
          created_at: string | null
          id: string
          preference_type: string
          preference_value: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          created_at?: string | null
          id?: string
          preference_type: string
          preference_value: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          confidence?: number | null
          created_at?: string | null
          id?: string
          preference_type?: string
          preference_value?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          auto_save: boolean | null
          avatar_url: string | null
          created_at: string | null
          fs_version: string | null
          full_name: string | null
          id: string
          show_advanced_options: boolean | null
          theme: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_save?: boolean | null
          avatar_url?: string | null
          created_at?: string | null
          fs_version?: string | null
          full_name?: string | null
          id?: string
          show_advanced_options?: boolean | null
          theme?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          auto_save?: boolean | null
          avatar_url?: string | null
          created_at?: string | null
          fs_version?: string | null
          full_name?: string | null
          id?: string
          show_advanced_options?: boolean | null
          theme?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_reference_library: {
        Row: {
          auto_attach: boolean
          category: string
          created_at: string
          description: string | null
          id: string
          image_url: string
          is_global: boolean
          keywords: string[]
          name: string
          slug: string
          updated_at: string
          use_for: string[]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_attach?: boolean
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url: string
          is_global?: boolean
          keywords?: string[]
          name: string
          slug: string
          updated_at?: string
          use_for?: string[]
          user_id: string
        }
        Update: {
          auto_attach?: boolean
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string
          is_global?: boolean
          keywords?: string[]
          name?: string
          slug?: string
          updated_at?: string
          use_for?: string[]
          user_id?: string
        }
        Relationships: []
      }
      user_reports: {
        Row: {
          admin_notes: string | null
          created_at: string | null
          description: string | null
          id: string
          report_type: string
          reported_user_id: string | null
          reporter_id: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          report_type: string
          reported_user_id?: string | null
          reporter_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
        }
        Update: {
          admin_notes?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          report_type?: string
          reported_user_id?: string | null
          reporter_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_streaks: {
        Row: {
          current_streak: number
          id: string
          last_check_in: string | null
          longest_streak: number
          total_check_ins: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          current_streak?: number
          id?: string
          last_check_in?: string | null
          longest_streak?: number
          total_check_ins?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          current_streak?: number
          id?: string
          last_check_in?: string | null
          longest_streak?: number
          total_check_ins?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          canceled_at: string | null
          created_at: string
          email: string
          id: string
          metadata: Json | null
          plan_name: string
          plan_status: string
          stripe_customer_id: string | null
          stripe_price_id: string | null
          stripe_subscription_id: string | null
          subscription_end_date: string | null
          subscription_start_date: string | null
          trial_end_date: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          canceled_at?: string | null
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          plan_name?: string
          plan_status?: string
          stripe_customer_id?: string | null
          stripe_price_id?: string | null
          stripe_subscription_id?: string | null
          subscription_end_date?: string | null
          subscription_start_date?: string | null
          trial_end_date?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          canceled_at?: string | null
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          plan_name?: string
          plan_status?: string
          stripe_customer_id?: string | null
          stripe_price_id?: string | null
          stripe_subscription_id?: string | null
          subscription_end_date?: string | null
          subscription_start_date?: string | null
          trial_end_date?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_violations: {
        Row: {
          created_at: string | null
          details: string | null
          id: string
          user_id: string | null
          violation_type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          details?: string | null
          id?: string
          user_id?: string | null
          violation_type: string
        }
        Update: {
          created_at?: string | null
          details?: string | null
          id?: string
          user_id?: string | null
          violation_type?: string
        }
        Relationships: []
      }
      video_generation_jobs: {
        Row: {
          aspect_ratio: string | null
          created_at: string
          duration_seconds: number | null
          error_message: string | null
          id: string
          model: string | null
          negative_prompt: string | null
          output_url: string | null
          preview_url: string | null
          progress: number
          prompt: string
          provider: string
          provider_job_id: string
          provider_payload: NonNullable<Json>
          reference_image_url: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aspect_ratio?: string | null
          created_at?: string
          duration_seconds?: number | null
          error_message?: string | null
          id: string
          model?: string | null
          negative_prompt?: string | null
          output_url?: string | null
          preview_url?: string | null
          progress?: number
          prompt: string
          provider?: string
          provider_job_id: string
          provider_payload?: NonNullable<Json>
          reference_image_url?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          aspect_ratio?: string | null
          created_at?: string
          duration_seconds?: number | null
          error_message?: string | null
          id?: string
          model?: string | null
          negative_prompt?: string | null
          output_url?: string | null
          preview_url?: string | null
          progress?: number
          prompt?: string
          provider?: string
          provider_job_id?: string
          provider_payload?: NonNullable<Json>
          reference_image_url?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      vision_memory: {
        Row: {
          ai_response: string
          category: string
          created_at: string
          id: string
          image_url: string
          metadata: Json | null
          tags: string[] | null
          thumbnail_url: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_response: string
          category?: string
          created_at?: string
          id?: string
          image_url: string
          metadata?: Json | null
          tags?: string[] | null
          thumbnail_url?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_response?: string
          category?: string
          created_at?: string
          id?: string
          image_url?: string
          metadata?: Json | null
          tags?: string[] | null
          thumbnail_url?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      voice_profiles: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_default: boolean | null
          metadata: Json | null
          name: string
          sample_duration_seconds: number | null
          sample_path: string | null
          sample_url: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_default?: boolean | null
          metadata?: Json | null
          name: string
          sample_duration_seconds?: number | null
          sample_path?: string | null
          sample_url?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_default?: boolean | null
          metadata?: Json | null
          name?: string
          sample_duration_seconds?: number | null
          sample_path?: string | null
          sample_url?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      worker_jobs: {
        Row: {
          attempts: number
          created_at: string
          created_by: string | null
          error: string | null
          finished_at: string | null
          id: string
          max_attempts: number
          payload: NonNullable<Json>
          priority: number
          result: Json | null
          scheduled_for: string
          started_at: string | null
          status: string
          type: string
          worker_name: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          created_by?: string | null
          error?: string | null
          finished_at?: string | null
          id?: string
          max_attempts?: number
          payload?: NonNullable<Json>
          priority?: number
          result?: Json | null
          scheduled_for?: string
          started_at?: string | null
          status?: string
          type: string
          worker_name?: string | null
        }
        Update: {
          attempts?: number
          created_at?: string
          created_by?: string | null
          error?: string | null
          finished_at?: string | null
          id?: string
          max_attempts?: number
          payload?: NonNullable<Json>
          priority?: number
          result?: Json | null
          scheduled_for?: string
          started_at?: string | null
          status?: string
          type?: string
          worker_name?: string | null
        }
        Relationships: []
      }
      worker_nodes: {
        Row: {
          capabilities: string[]
          created_at: string
          hostname: string | null
          id: string
          jobs_processed: number
          last_heartbeat: string
          metadata: NonNullable<Json>
          version: string | null
          worker_name: string
        }
        ComputedFields: never
        Insert: {
          capabilities?: string[]
          created_at?: string
          hostname?: string | null
          id?: string
          jobs_processed?: number
          last_heartbeat?: string
          metadata?: NonNullable<Json>
          version?: string | null
          worker_name: string
        }
        Update: {
          capabilities?: string[]
          created_at?: string
          hostname?: string | null
          id?: string
          jobs_processed?: number
          last_heartbeat?: string
          metadata?: NonNullable<Json>
          version?: string | null
          worker_name?: string
        }
        Relationships: []
      }
      writing_samples: {
        Row: {
          category: string | null
          content: string
          created_at: string
          id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content: string
          created_at?: string
          id?: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          content?: string
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      category_summary: {
        Row: {
          auto_category: string | null
          first_interaction: string | null
          last_interaction: string | null
          sample_questions: string | null
          sample_responses: string | null
          total_interactions: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      category_training_data: {
        Row: {
          auto_category: string | null
          interactions: Json | null
        }
        ComputedFields: never
        Relationships: []
      }
      feedback_audit: {
        Row: {
          unmatched_feedback: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      feedback_unmatched_details: {
        Row: {
          created_at: string | null
          id: string | null
          input_text: string | null
          output_text: string | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      hatch_batch_financials: {
        Row: {
          batch_code: string | null
          batch_id: string | null
          break_even_per_chick: number | null
          owner_id: string | null
          profit: number | null
          savings: number | null
          total_expenses: number | null
          total_revenue: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      hatch_dashboard_summary: {
        Row: {
          active_batches: number | null
          chicks_available: number | null
          eggs_in_incubation: number | null
          next_expected_hatch: string | null
          owner_id: string | null
          planned_batches: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      hatch_latest_checks: {
        Row: {
          batch_id: string | null
          candling_status: string | null
          checked_at: string | null
          egg_turner_status: string | null
          humidity_percent: number | null
          id: string | null
          incubation_day: number | null
          next_action: string | null
          notes: string | null
          observed_humidity_range: string | null
          owner_id: string | null
          temperature_f: number | null
          vent_status: string | null
          water_reservoir_status: string | null
          water_type: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "hatch_checks_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batch_financials"
            referencedColumns: ["batch_id", "owner_id"]
          },
          {
            foreignKeyName: "hatch_checks_batch_fk"
            columns: ["batch_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "hatch_batches"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      sellable_ai_categories: {
        Row: {
          ai_response: string | null
          category: string | null
          created_at: string | null
          id: string | null
          user_input: string | null
        }
        ComputedFields: never
        Insert: {
          ai_response?: string | null
          category?: never
          created_at?: string | null
          id?: string | null
          user_input?: string | null
        }
        Update: {
          ai_response?: string | null
          category?: never
          created_at?: string | null
          id?: string | null
          user_input?: string | null
        }
        Relationships: []
      }
      sellable_ai_dataset: {
        Row: {
          ai_response: string | null
          category: string | null
          created_at: string | null
          id: string | null
          user_input: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      sellable_ai_interactions: {
        Row: {
          ai_response: string | null
          category: string | null
          id: string | null
          user_input: string | null
        }
        ComputedFields: never
        Insert: {
          ai_response?: string | null
          category?: never
          id?: string | null
          user_input?: string | null
        }
        Update: {
          ai_response?: string | null
          category?: never
          id?: string | null
          user_input?: string | null
        }
        Relationships: []
      }
      sellable_dataset: {
        Row: {
          ai_response: string | null
          category: string | null
          id: string | null
          user_input: string | null
        }
        ComputedFields: never
        Insert: {
          ai_response?: string | null
          category?: never
          id?: string | null
          user_input?: string | null
        }
        Update: {
          ai_response?: string | null
          category?: never
          id?: string | null
          user_input?: string | null
        }
        Relationships: []
      }
      unmatched_feedback: {
        Row: {
          created_at: string | null
          flagged: boolean | null
          id: string | null
          input_text: string | null
          output_text: string | null
          score: number | null
          self_notes: string | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      user_interaction_feedback_audit: {
        Row: {
          ai_response: string | null
          feedback_time: string | null
          flagged: boolean | null
          input_text: string | null
          interaction_time: string | null
          output_text: string | null
          score: number | null
          self_notes: string | null
          user_input: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      audit_user_platform_sync: {
        Args: Record<PropertyKey, never>
        Returns: {
          cridergpt_features: string[]
          cridergpt_tier: string
          email: string
          fsmb_tier: string
          full_name: string
          google_account_id: string
          last_audit_date: string
          payment_status: string
          revenue_total: number
          stripe_customer_id: string
          stripe_subscription_id: string
          subscription_end_date: string
          subscription_start_date: string
          sync_issues: string[]
          total_tokens_used: number
          total_tts_requests: number
          unlock_status: string
          user_id: string
        }[]
      }
      batch_sync_user_tiers: {
        Args: Record<PropertyKey, never>
        Returns: {
          new_tier: string
          old_tier: string
          sync_result: Json
          user_id: string
        }[]
      }
      can_use_calculator: { Args: { user_uuid: string }; Returns: Json }
      can_user_make_request: {
        Args: {
          request_type?: string
          requested_amount?: number
          user_uuid: string
        }
        Returns: Json
      }
      can_user_request_tts:
        | { Args: Record<PropertyKey, never>; Returns: boolean }
        | { Args: { uid: string }; Returns: boolean }
      check_plus_access:
        | { Args: Record<PropertyKey, never>; Returns: boolean }
        | { Args: { feature?: string }; Returns: boolean }
      check_tier_limit:
        | { Args: Record<PropertyKey, never>; Returns: boolean }
        | { Args: { limit_type: string }; Returns: number }
      claim_next_worker_job: {
        Args: { p_types?: string[]; p_worker_name: string }
        Returns: {
          attempts: number
          created_at: string
          created_by: string | null
          error: string | null
          finished_at: string | null
          id: string
          max_attempts: number
          payload: NonNullable<Json>
          priority: number
          result: Json | null
          scheduled_for: string
          started_at: string | null
          status: string
          type: string
          worker_name: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "worker_jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      cleanup_expired_stories: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      cleanup_old_data: { Args: Record<PropertyKey, never>; Returns: undefined }
      compute_user_revenue_mapping: {
        Args: Record<PropertyKey, never>
        Returns: {
          active_subscriptions: number
          email: string
          features_purchased: string[]
          last_payment_date: string
          payment_method_status: string
          stripe_customer_id: string
          total_payments_amount: number
          user_id: string
        }[]
      }
      create_plus_only_rls: {
        Args: { feature?: string; target_table_name: string }
        Returns: undefined
      }
      create_tier_limit_policy: {
        Args: {
          limit_column: string
          limit_type: string
          target_table_name: string
        }
        Returns: undefined
      }
      example_function: { Args: { input_value: number }; Returns: number }
      generate_complete_platform_audit: {
        Args: Record<PropertyKey, never>
        Returns: {
          audit_id: string
          audit_timestamp: string
          email: string
          feature_id_cridergpt: string
          feature_id_fsmb: string
          feature_name_cridergpt: string
          feature_name_fsmb: string
          features_unlocked_vs_paid: string
          full_name: string
          google_account_id: string
          missing_unlocks: string[]
          notes: string
          payment_id: string
          price: number
          revenue_total: number
          status: string
          stripe_customer_id: string
          user_id: string
          user_unlocked: boolean
        }[]
      }
      generate_reply: {
        Args: { persona: string; user_message: string }
        Returns: string
      }
      get_all_active_plans: {
        Args: Record<PropertyKey, never>
        Returns: {
          features: Json
          limits: Json
          plan_display_name: string
          plan_name: string
          price_monthly: number
          sort_order: number
        }[]
      }
      get_crideros_milestone:
        | {
            Args: Record<PropertyKey, never>
            Returns: Record<string, unknown>[]
          }
        | { Args: { milestone_name: string }; Returns: string }
      get_crideros_start_date: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_crideros_timeline: {
        Args: Record<PropertyKey, never>
        Returns: {
          milestone_date: string
          milestone_description: string
          milestone_name: string
          milestone_status: string
        }[]
      }
      get_inactive_users_for_reminder: {
        Args: {
          _inactive_since: string
          _last_reminder_before: string
          _limit?: number
        }
        Returns: {
          days_away: number
          display_name: string
          email: string
          tier: string
          user_id: string
        }[]
      }
      get_owner_details:
        | {
            Args: Record<PropertyKey, never>
            Returns: {
              contact_email: string
              owner_name: string
            }[]
          }
        | {
            Args: { check_email: string }
            Returns: {
              is_owner: boolean
              permissions: Json
              role: string
            }[]
          }
      get_plan_features: {
        Args: { plan_name_input: string }
        Returns: {
          features: Json
          limits: Json
          plan_display_name: string
          plan_name: string
          price_monthly: number
        }[]
      }
      get_stripe_customer_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_subscription_status:
        | {
            Args: Record<PropertyKey, never>
            Returns: {
              amount: number
              cancel_at_period_end: boolean
              currency: string
              current_period_end: string
              interval_count: number
              interval_value: string
              price_id: string
              product_name: string
              status: string
              subscription_id: string
            }[]
          }
        | {
            Args: { user_id: string }
            Returns: {
              current_period_end: string
              is_subscribed: boolean
              price_id: string
              subscription_status: string
            }[]
          }
      get_training_inputs: {
        Args: {
          input_category?: string
          limit_count?: number
          user_uuid: string
        }
        Returns: {
          category: string
          content: string
          created_at: string
          id: string
          metadata: Json
        }[]
      }
      get_usage_summary: { Args: { user_uuid: string }; Returns: Json }
      get_user_current_plan: {
        Args: { user_uuid?: string }
        Returns: {
          current_plan: string
          email: string
          is_active: boolean
          plan_display_name: string
          plan_limits: Json
          platform_features: Json
          plus_access: boolean
          pro_access: boolean
          stripe_customer_id: string
          stripe_subscription_id: string
          subscription_end_date: string
          subscription_status: string
          tier: string
          user_id: string
        }[]
      }
      get_user_entitlement: {
        Args: { _user_id: string }
        Returns: {
          expires_at: string
          is_active: boolean
          plan: string
          source: string
        }[]
      }
      get_user_sync_data: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          email: string
          full_name: string
          id: string
          last_sign_in_at: string
          tier: string
          tier_created_at: string
          tokens_used: number
          tts_requests: number
          user_plan: string
          username: string
        }[]
      }
      has_active_subscription: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      has_livestock_access: {
        Args: { check_animal_id: string; check_user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_tier_feature: { Args: { feature: string }; Returns: boolean }
      is_feature_enabled: { Args: { _key: string }; Returns: boolean }
      is_founder:
        | { Args: Record<PropertyKey, never>; Returns: boolean }
        | { Args: { check_email: string }; Returns: boolean }
      is_guardian_of: {
        Args: { child_uuid: string; guardian_uuid: string }
        Returns: boolean
      }
      is_hatching_owner: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_spending_group_member: {
        Args: { check_group_id: string; check_user_id: string }
        Returns: boolean
      }
      log_tier_upgrade:
        | {
            Args: {
              p_new_tier: string
              p_old_tier: string
              p_stripe_event_id: string
              p_user_id: number
            }
            Returns: undefined
          }
        | {
            Args: {
              p_new_tier?: string
              p_old_tier?: string
              p_stripe_event_id?: string
              p_user_id: string
            }
            Returns: undefined
          }
      match_rag_chunks: {
        Args: {
          match_count?: number
          match_threshold?: number
          match_user_id: string
          query_embedding: string
        }
        Returns: {
          content: string
          similarity: number
          source_id: string
          source_type: string
          source_uri: string
          title: string
        }[]
      }
      purge_old_ai_interactions: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      record_calculator_usage: {
        Args: {
          calc_type: string
          input_data: Json
          project_id?: string
          result_data: Json
          user_uuid: string
        }
        Returns: string
      }
      record_usage: {
        Args: { amount_used?: number; request_type: string; user_uuid: string }
        Returns: boolean
      }
      reset_monthly_usage: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      reset_query_statistics: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      run_data_autoprune: { Args: Record<PropertyKey, never>; Returns: Json }
      safe_batch_sync_user_tiers: {
        Args: Record<PropertyKey, never>
        Returns: {
          message: string
          new_tier: string
          previous_tier: string
          status: string
          sync_timestamp: string
          user_id: string
        }[]
      }
      update_pro_access: {
        Args: { new_pro_status: boolean; user_id: string }
        Returns: undefined
      }
      user_has_feature_access: {
        Args: { feature_name: string }
        Returns: boolean
      }
      validate_cross_platform_unlocks: {
        Args: Record<PropertyKey, never>
        Returns: {
          cridergpt_feature_id: string
          cridergpt_feature_name: string
          cridergpt_unlocked: boolean
          email: string
          fsmb_feature_id: string
          fsmb_feature_name: string
          fsmb_unlocked: boolean
          price_paid: number
          unlock_consistent: boolean
          user_id: string
          validation_notes: string
        }[]
      }
      verify_developer: { Args: { check_user_id?: string }; Returns: Json }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
