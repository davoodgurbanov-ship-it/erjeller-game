import sys
base='/mnt/project-files/game/'
sh=open(base+'src/shell.html',encoding='utf8').read()
three=open('/tmp/t/node_modules/three/build/three.min.js',encoding='utf8').read()
orb=open('/tmp/t/node_modules/three/examples/js/controls/OrbitControls.js',encoding='utf8').read()
ex='/tmp/t/node_modules/three/examples/js/'
extra=''.join('<script>\n'+open(ex+f,encoding='utf8').read()+'\n</script>\n' for f in ['loaders/GLTFLoader.js','utils/SkeletonUtils.js'])
import base64,os,json
A=base+'assets/'
glb={f[:-4]:base64.b64encode(open(A+f,'rb').read()).decode() for f in sorted(os.listdir(A)) if f.endswith('.glb')}
models='<script>/* 3D models: Kenney Mini Characters + Furniture Kit (CC0, www.kenney.nl) */\nconst GLB='+json.dumps(glb)+';\n</script>\n'
libs='<script>/* three.js r128, MIT licence */\n'+three+'\n</script>\n<script>\n'+orb+'\n</script>\n'+extra+models
rd=lambda f:open(base+'src/'+f,encoding='utf8').read()
sc=rd('scene.js');assert '/*WALK*/' in sc
sc=sc.replace('/*WALK*/',rd('walk.js')).replace('/*MODELS*/',rd('models.js'))
game='{\n'+''.join(rd(f)+'\n' for f in ['logic.js','events.js','ui.js','menu.js','cloud.js'])+sc+'\n}'
out=sh.replace('<!--LIBS-->',libs).replace('<!--GAME-->',game)
open(sys.argv[1],'w',encoding='utf8').write(out)
print('built',len(out))
