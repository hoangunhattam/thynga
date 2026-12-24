#!/usr/bin/env python3
"""Gom chữ trong tên sách / tên bài / tên mục → fonts/title/noto-serif-sc-900.woff2 (kiểu chữ tiêu đề).
Chạy lại khi thêm sách mới:  npm pack @fontsource/noto-serif-sc && tar xzf *.tgz && python3 make_title_font.py <thư mục package>
Cần: pip install fonttools brotli.  Chữ nào chưa có trong file này thì web tự dùng 文楷."""
import glob, os, re, sys, pathlib
from fontTools import subset
from fontTools.merge import Merger
from fontTools.ttLib import TTFont
here = pathlib.Path(__file__).resolve().parent; pkg = pathlib.Path(sys.argv[1])
txt = (here/'data/books.js').read_text() + '目录词汇课文生词注释练习扩展听力阅读写作翻译口语书写故事积累测试导言单元第课套全真模拟题集试卷标准教程练习册报刊阅读下上高级综合与表达话题成语' + ''.join(chr(c) for c in range(32,127))
for f in glob.glob(str(here/'data/*/*.js')):
    s = pathlib.Path(f).read_text()
    for m in re.finditer(r'"t":\s*"h2",\s*"text":\s*"([^"]*)"|"title":\s*"([^"]*)"', s): txt += m[1] or m[2] or ''
left = {ord(c) for c in txt if ord(c) < 0x20000 and not (0xC0 <= ord(c) < 0x2000)}; n = len(left)
parts = []; files = sorted(pkg.glob('files/noto-serif-sc-*-900-normal.woff2'), key=lambda p: ('latin' not in p.name, p.name))
for p in files:
    f = TTFont(p); cm = set(f.getBestCmap()) & left
    if not cm: continue
    o = subset.Options(); o.layout_features = []; o.hinting = False; s = subset.Subsetter(o); s.populate(unicodes=cm); s.subset(f)
    for t in ('GSUB','GPOS','GDEF','vhea','vmtx','VORG','DSIG','BASE','STAT'):
        if t in f: del f[t]
    f.flavor = None; q = f'/tmp/title{len(parts)}.ttf'; f.save(q); parts.append(q); left -= cm
out = here/'fonts/title'; out.mkdir(exist_ok=True)
m = Merger().merge(parts); m.flavor = 'woff2'; m.save(out/'noto-serif-sc-900.woff2')
print(n, 'chữ ·', len(left), 'chữ không có ·', os.path.getsize(out/'noto-serif-sc-900.woff2')//1024, 'KB')
