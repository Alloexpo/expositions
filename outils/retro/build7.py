import os,shutil,subprocess,sys,hashlib
OUT=sys.argv[1];shutil.rmtree(OUT,ignore_errors=True);os.makedirs(OUT+'/fonts');shutil.copytree('out7/img',OUT+'/img');shutil.copy('out7/expos.json',OUT)
F='node_modules/@fontsource-variable/'
for a,b in(('fraunces/files/fraunces-latin-opsz-normal','fraunces'),('fraunces/files/fraunces-latin-opsz-italic','fraunces-i'),('inter/files/inter-latin-wght-normal','inter')):shutil.copy(F+a+'.woff2',f'{OUT}/fonts/{b}.woff2')
subprocess.run(['npx','esbuild','v7/main.js','--bundle','--minify','--format=esm','--target=es2022',f'--outfile={OUT}/app.js','--log-level=warning'],check=True)
V=hashlib.sha1(b''.join(open(f,'rb').read() for f in(f'{OUT}/app.js',f'{OUT}/expos.json','tpl7.html'))).hexdigest()[:8]
for f,t in((f'{OUT}/app.js',open(f'{OUT}/app.js',encoding='utf-8').read()),(f'{OUT}/index.html',open('tpl7.html',encoding='utf-8').read())):open(f,'w',encoding='utf-8').write(t.replace('@@V@@',V))
print(V)
