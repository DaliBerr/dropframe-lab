const fs = require('node:fs');
const {join} = require('node:path');
const src = (file) => fs.readFileSync(join(__dirname, 'src', file),'utf8').replace(/\r\n/g,'\n');
const css = src('style.css').replace(/url\((dm|mono|fraunces)\.woff2\)/g, (_,font) => {
  const b64=fs.readFileSync(join(__dirname,'src','fonts',font+'.woff2')).toString('base64');
  return 'url(data:font/woff2;base64,'+b64+')';
});
const replacements={'/*STYLE*/':css,'<!--ART-->':src('art.svg'),'/*PHYSICS*/':src('physics.js'),'/*SCENE*/':src('scene.js'),'/*APP*/':src('copy.js')+'\n'+src('app.js')};
let page = src('page.html');
for(const [marker,content] of Object.entries(replacements)) {
  if(!page.includes(marker)) throw new Error('Missing '+marker);
  page=page.replace(marker,()=>content);
}
const licenses=['dm','fraunces','mono'].map(f=>src('fonts/'+f+'-OFL.txt').replaceAll('--','- -')).join('\n\n');
page += '\n<!-- Bundled font notices\n'+licenses+'\n-->\n';
if(process.argv.includes('--check')) {
  if(fs.readFileSync(join(__dirname,'index.html'),'utf8').replace(/\r\n/g,'\n')!==page) throw new Error('Please run node build.cjs');
  console.log('Reproducible index.html verified.');
} else fs.writeFileSync(join(__dirname,'index.html'),page);
