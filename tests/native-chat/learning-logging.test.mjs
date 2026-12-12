import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

// Execute the real hooks and native transport with isolated auth/database fixtures.
const code = (await build({
  entryPoints: ['src/hooks/useAILearning.ts'], bundle: true, write: false,
  platform: 'node', format: 'esm',
  plugins: [{ name: 'learning-fixtures', setup(build) {
    build.onResolve({ filter: /^(react|@\/contexts\/AuthContext|@\/integrations\/supabase\/client|@\/hooks\/use-toast)$/ }, args => ({ path: args.path, namespace: 'fixture' }));
    build.onLoad({ filter: /.*/, namespace: 'fixture' }, ({ path }) => ({
      contents: path === 'react'
        ? 'export const useCallback=f=>f; export const useState=v=>[v,()=>{}];'
        : path.includes('AuthContext')
          ? 'export const useAuth=()=>({user:globalThis.__learning.user});'
          : path.includes('use-toast')
            ? 'export const useToast=()=>({toast:entry=>globalThis.__learning.notices.push(entry)});'
            : 'export const supabase={functions:{invoke:(...args)=>globalThis.__learning.invoke(...args)},from:table=>globalThis.__learning.from(table)};',
      loader: 'js',
    }));
  } }],
})).outputFiles[0].text;
const { useAILearning } = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
const model = 'andromeda-3.0-360m-100';
function fixture({ failTable, rejectInference = false, signedIn = true } = {}) {
  const state = {
    user: signedIn ? { id: 'signed-in-owner' } : null,
    notices: [], writes: [], requests: [],
    async invoke(name, { body }) {
      state.requests.push({ name, body });
      return rejectInference ? { data: { error: 'Selected model failed' }, error: null }
        : { data: { response: '4', model, requested_model: model, request_id: 'test-request',
          answer_origin: 'native_model', finish_reason: 'eos', generated_tokens: 1 }, error: null };
    },
    from(table) {
      return { async insert(row) {
        state.writes.push({ table, row });
        return { error: table === failTable ? { message: 'Storage unavailable' } : null };
      } };
    },
  };
  globalThis.__learning = state;
  return state;
}
test('native model chats log both interaction and full AI memory with model provenance', async () => {
  const state = fixture();
  const result = await useAILearning().generateSmartResponse('What is 2 + 2?', 'native:' + model, 'chat');
  assert.equal(result.response, '4');
  assert.equal(state.requests.length, 1);
  assert.equal(state.requests[0].body.model, 'native:' + model);
  assert.deepEqual(state.writes.map(write => write.table), ['ai_interactions', 'ai_memory']);
  const interaction = state.writes[0].row;
  assert.equal(interaction.user_id, 'signed-in-owner');
  assert.equal(interaction.user_input, 'What is 2 + 2?');
  assert.equal(interaction.ai_response, '4');
  assert.ok(interaction.context_tags.includes(model));
  const memory = state.writes[1].row;
  assert.equal(memory.user_id, 'signed-in-owner');
  assert.equal(memory.details, '4');
  assert.equal(memory.source, 'conversation');
  assert.equal(memory.metadata.model, model);
  assert.equal(memory.metadata.request_id, 'test-request');
  assert.equal(memory.metadata.finish_reason, 'eos');
  assert.equal(memory.metadata.userInput, 'What is 2 + 2?');
  assert.equal(state.notices.length, 0);
});
for (const table of ['ai_interactions', 'ai_memory']) {
  test(`${table} failure preserves the native reply, warns once and never repeats inference`, async () => {
    const state = fixture({ failTable: table });
    const result = await useAILearning().generateSmartResponse('What is 2 + 2?', 'native:' + model);
    assert.equal(result.response, '4');
    assert.equal(state.requests.length, 1);
    assert.equal(state.writes.length, 2);
    assert.equal(state.notices.length, 1);
    assert.equal(state.notices[0].variant, 'destructive');
  });
}
test('failed inference writes no fabricated learning record', async () => {
  const state = fixture({ rejectInference: true });
  await assert.rejects(useAILearning().generateSmartResponse('Hello', 'native:' + model), /Selected model failed/);
  assert.equal(state.writes.length, 0);
});
test('signed-out native requests do not generate or log another users data', async () => {
  const state = fixture({ signedIn: false });
  await assert.rejects(useAILearning().generateSmartResponse('Hello', 'native:' + model), /Sign in/);
  assert.equal(state.requests.length, 0);
  assert.equal(state.writes.length, 0);
});