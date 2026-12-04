import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculate,combinations} from './calculator.js';
// 按奶兔、银灰、M3 的不上场、普通、精锐状态排列。
const expected = [
  [9,18],[12,24],[15,29],[16,32],[19,37],[22,43],[23,45],[26,51],[28,56],
  [18,27],[24,36],[30,44],[32,48],[38,56],[44,65],[46,68],[52,77],[56,84],
  [27,36],[36,48],[45,59],[48,64],[57,75],[66,87],[69,91],[78,103],[84,112]
];
test('全部54种情况与给定表格一致',()=>{
  const rows = combinations(); assert.equal(rows.length,27);
  rows.forEach((row,i)=>assert.deepEqual([row.ordinary,row.elite],expected[i],JSON.stringify(row)));
});
test('奇数上限最后一次佩佩1层、奶兔完整2层',()=>{
  const r=calculate({pepe:2,rabbit:2,silver:1,m3:1});
  assert.equal(r.limit,37);assert.equal(r.triggers,19);assert.equal(r.last,1);assert.equal(r.final,3);assert.equal(r.total,75);
});
test('百分比先相加再取整',()=>{assert.equal(calculate({pepe:2,rabbit:0,silver:1,m3:1}).limit,37);});
test('非法状态不被接受',()=>{assert.throws(()=>calculate({pepe:0}),RangeError);});
