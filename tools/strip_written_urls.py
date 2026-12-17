#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把非真实语篇(real!==true)的 url 清空，避免"查看原文"链接到对不上的页面。"""
import os, re, json
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ppath = os.path.join(ROOT, 'js', 'passages.js')
src = open(ppath, encoding='utf-8').read()

# 用 node 解析出数组，处理后再写回：为保证语法正确，借助 node
import subprocess
script = r'''
const fs=require('fs');
const p='%s';
let s=fs.readFileSync(p,'utf8');
// 提取 PASSAGES 数组文本
const m=s.match(/const PASSAGES = \[([\s\S]*?)\n\];/);
if(!m){console.error('no array');process.exit(1);}
const {PASSAGES}=require(p);
const arr=PASSAGES.map(x=>{ if(!x.real) x.url=''; return x; });
const block='const PASSAGES = [\n'+arr.map(x=>'  '+JSON.stringify(x)).join(',\n')+'\n];';
s=s.slice(0,m.index)+block+s.slice(m.index+m[0].length);
fs.writeFileSync(p,s);
console.log('written',arr.length,'real',arr.filter(x=>x.real).length,'url kept',arr.filter(x=>x.url).length);
''' % ppath
open('/tmp/strip_urls.js','w',encoding='utf-8').write(script)
r = subprocess.run(['node','/tmp/strip_urls.js'], capture_output=True, text=True)
print(r.stdout, r.stderr)
