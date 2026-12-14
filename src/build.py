import sys
base='/mnt/project-files/game/'
sh=open(base+'src/shell.html',encoding='utf8').read()
three=open('/tmp/t/node_modules/three/build/three.min.js',encoding='utf8').read()
orb=open('/tmp/t/node_modules/three/examples/js/controls/OrbitControls.js',encoding='utf8').read()
libs='<script>/* three.js r128, MIT licence */\n'+three+'\n</script>\n<script>\n'+orb+'\n</script>'
rd=lambda f:open(base+'src/'+f,encoding='utf8').read()
sc=rd('scene.js');assert '/*WALK*/' in sc
sc=sc.replace('/*WALK*/',rd('walk.js'))
game='{\n'+''.join(rd(f)+'\n' for f in ['logic.js','events.js','ui.js','menu.js','cloud.js'])+sc+'\n}'
out=sh.replace('<!--LIBS-->',libs).replace('<!--GAME-->',game)
open(sys.argv[1],'w',encoding='utf8').write(out)
print('built',len(out))
