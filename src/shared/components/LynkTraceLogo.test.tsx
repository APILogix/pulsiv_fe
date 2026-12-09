import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {expect,it} from 'vitest';
import {LynkTraceLogo} from './LynkTraceLogo';

it('keeps paint references local when hidden and visible wordmarks share a size',()=>{
  const html=renderToStaticMarkup(<><div hidden><LynkTraceLogo size={24}/></div><LynkTraceLogo size={24}/></>);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  expect(new Set(ids).size).toBe(ids.length);
  const logos=[...html.matchAll(/<svg\b[\s\S]*?<\/svg>/g)].map(m=>m[0]);
  expect(logos).toHaveLength(2);
  for(const logo of logos)for(const reference of logo.matchAll(/url\(#([^)]*)\)/g))expect(logo).toContain('id="'+reference[1]+'"');
});
