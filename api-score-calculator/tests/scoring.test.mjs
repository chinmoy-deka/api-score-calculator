import assert from 'node:assert/strict';import fs from 'node:fs';import {calculate,bracketScore} from '../js/scoring-engine.js';
const rule=JSON.parse(fs.readFileSync(new URL('../rules/assam-ap-2022.json',import.meta.url)));
for(const [v,expected] of [[85,9],[84.99,7],[75,7],[74.99,5],[65,5],[64.99,3],[50,3],[49.99,2]])assert.equal(bracketScore(v,rule.academic.class10).score,expected);
for(const [v,expected] of [[90,24],[89.99,22],[85,22],[84.99,17],[80,17],[79.99,12],[49.99,7]])assert.equal(bracketScore(v,rule.academic.graduation).score,expected);
assert.ok(bracketScore(54.99,rule.academic.postgraduation).warning);
const result=calculate({class10:85,class12:85,graduation:90,postgraduation:90,phd:true,mtech:true,journal:10,conference:10,book:10,months:12,ncc:true,gold:true,sports:true,interview:3},rule);
assert.equal(result.subtotal,97);assert.equal(result.total,100);
console.log('All scoring tests passed');
