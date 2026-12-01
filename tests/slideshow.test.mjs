import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { heroSlides, slideshowReducer } from '../src/data/slideshow.ts';
import { marathi } from '../src/data/localization.ts';

test('automatic slideshow advances and wraps through at most four real images', () => {
  assert.equal(heroSlides.length,4);
  for(const slide of heroSlides) { assert.ok(fs.existsSync(`public${slide.image}`)); assert.ok(marathi[slide.title]); assert.ok(marathi[slide.caption]); }
  let state={index:0,paused:false};
  for(let i=0;i<4;i++) state=slideshowReducer(state,'tick');
  assert.deepEqual(state,{index:0,paused:false});
});
test('centre toggles pause; right click advances while staying paused', () => {
  let state=slideshowReducer({index:0,paused:false},'toggle');
  assert.equal(state.paused,true);
  assert.deepEqual(slideshowReducer(state,'tick'),state);
  state=slideshowReducer(state,'next');
  assert.deepEqual(state,{index:1,paused:true});
  assert.deepEqual(slideshowReducer(state,'tick'),state);
  state=slideshowReducer(state,'toggle');
  assert.deepEqual(slideshowReducer(state,'tick'),{index:2,paused:false});
});
test('left click moves backwards and wraps without changing pause state', () => {
  assert.deepEqual(slideshowReducer({index:0,paused:true},'previous'),{index:3,paused:true});
});
