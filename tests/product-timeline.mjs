import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';

const result = await build({ entryPoints: ['src/lib/productTimeline.ts'], bundle: true, write: false, platform: 'node', format: 'esm', alias: { '@': './src' } });
const { productMilestones, milestoneYears, selectMilestones, milestoneDate } = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`);
assert.equal(productMilestones.find(item => item.id === 'first-build').date, '2025-06');
assert.equal(productMilestones.find(item => item.id === 'launch').date, '2025-07');
assert.equal(productMilestones.find(item => item.id === 'universal-compute').date, '2026-12-08');
assert.equal(productMilestones.find(item => item.id === 'hybrid-plan').status, 'Planned');
assert.equal(productMilestones.find(item => item.id === 'native-apps').status, 'Development');
assert.deepEqual(milestoneYears([...productMilestones, { date: '2027-01-01' }]), ['2025', '2026', '2027']);
assert.deepEqual(selectMilestones(productMilestones, '2025', 'Agriculture').map(item => item.id), ['agriculture', 'ffa']);
assert.equal(selectMilestones(productMilestones, '2025', 'Engineering').length, 0);
assert.equal(milestoneDate('2025-06'), 'June 2025');
assert.equal(milestoneDate('2026-12-08'), 'December 8, 2026');
assert.equal(productMilestones.some(item => 'spending' in item), false);
assert.equal(new Set(productMilestones.map(item => item.id)).size, productMilestones.length);
console.log('PASS: documented dates, development states, filters, future years, and no invented spending.');