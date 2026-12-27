/* Vector theatre. World coordinates stay in metres. Only the camera moves. */
const Theatre = (() => {
  const node = id => document.getElementById(id);
  const attr = (id, values) => {
    const n=node(id);
    for(const [k,v] of Object.entries(values)) n.setAttribute(k,v);
  };
  const transform=(id,x,y,sx=1,sy=sx)=>attr(id,{transform:`translate(${x} ${y}) scale(${sx} ${sy})`});
  const html=(id,s)=>{if(node(id).innerHTML!==s) node(id).innerHTML=s};
  const ink='#103a45', warm='#fff8e4', coral='#b63b1c';
  const line=(x1,y1,x2,y2,c,w,extra='')=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const txt=(x,y,s,color=warm,kind='airLabel',align='middle')=>`<text x="${x}" y="${y}" class="${kind}" fill="${color}" text-anchor="${align}">${s}</text>`;
  let seed=3819;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  let trees='';
  for(const [x0,y0,x1,y1,n] of [[-90,155,28,257,14],[25,256,162,303,18],[945,303,977,286,5],[1040,270,1240,210,26],[1240,216,1500,236,36]]){
    for(let i=0;i<n;i++){
      const p=i/n, s=.35+rand()*.95;
      trees+=`<use href="#pine" transform="translate(${x0+(x1-x0)*p} ${y0+(y1-y0)*p}) scale(${s})"/>`;
    }
  }
  html('forest',trees);
  let water='';
  for(let i=0;i<148;i++){
    const x=rand()*1900-260,y=rand()*122;
    water+=line(x,y,x+8+rand()*53,y,i%3?'#d4f5d6':'#104756',rand()*2+.7,`opacity="${.10+rand()*.25}" stroke-linecap="round"`);
  }
  for(let i=0;i<29;i++){
    const x=796+rand()*166,y=rand()*78;
    water+=line(x,y,x+rand()*43+10,y,'#ffe9ac',rand()*2.9+.9,`opacity="${.16+rand()*.47}" stroke-linecap="round"`);
  }
  html('ripples',water);
  const dim=q=>{
    const small=window.innerWidth<=620, mid=window.innerWidth<=780;
    const W=small?660:mid?940:1200, H=small?532:mid?464:442;
    const floor=H-(small?95:83);
    const scale=W/(q.boat==null?145:small?181:168);
    return {W,H,small,mid,floor,scale,origin:W*(q.boat==null?.158:small?.154:.115)};
  };
  function pointer(q,clientX) {
    const {W,scale,origin}=dim(q), rect=node('stage').getBoundingClientRect();
    return Math.round(((clientX-rect.left)*W/rect.width-origin)/scale);
  }
  let layoutKey='';
  function draw(s, copy) {
    const {q,guess,t,frame,phase}=s, {W,H,small,mid,floor,scale,origin}=dim(q);
    const follow=frame==='plane', ready=phase==='setup', rescue=q.boat!=null;
    const release=rescue?guess:0;
    const p=Flight.at(q,release,t), total=Flight.time(q);
    const ox=follow ? W*.5-p.plane*scale : origin;
    const X=x=>ox+scale*x;
    // Use independent scales so that the transfer trial fits on a phone.
    const bottom=floor-1;
    const zoom=(bottom-(small?147:mid?116:111))/(q.h===80?80:50);
    const Y=y=>bottom-y*zoom, py=Y(q.h), px=X(p.plane);
    const r=small?.87:mid?.96:1.04;
    const u=small?1.26:mid?1.1:1;
    const width=W/1200, height=(floor-28)/335;
    const dx=follow ? Math.min(290*width,(p.plane-release)*scale*.38) : 0;
    const key=[W,H,rescue,s.lang].join('-');
    if(layoutKey!==key){
      layoutKey=key;
      attr('stage',{viewBox:`0 0 ${W} ${H}`});
      attr('skyBg',{width:W,height:floor});attr('waterBg',{width:W,height:H-floor+32,y:floor-32});
      transform('weather',0,0,width,Math.min(1.13,height));
      transform('sun',908,small?133:127,small?1.32:1,(small?1.32:1)*width/Math.min(1.13,height));
      transform('tower',1012,274,small?1.34:.88,(small?1.34:.88)*width/height);
      transform('ridge',0,0,width,height);
      let ticks='';
      for(let m=-120;m<=240;m+=2){
        const x=m*scale, major=m%(small?20:10)===0, medium=m%10===0;
        ticks+=line(x,floor+31,x,floor+(major?45:medium?41:36),warm,major?2:1,major?'':'opacity=".55"');
        if(major) ticks+=txt(x,floor+(small?74:66),String(m),warm,'rangeLabel');
      }
      html('ticks',ticks);
      node('scene').dataset.rescue=String(rescue);
    }
    node('scene').dataset.ready=String(ready);
    transform('ticks',ox,0);
    // Hide an edge label as a whole so that a clipped minus sign cannot
    // turn a negative shore coordinate into a positive one.
    for (const mark of node('ticks').querySelectorAll('text')) {
      const x=+mark.getAttribute('x')+ox;
      const room=mark.textContent.length*(small?7:mid?6:5)+2;
      const shown=x>=room&&x<=W-room;
      if ((mark.getAttribute('visibility')!=='hidden')!==shown)
        mark.setAttribute('visibility',shown?'visible':'hidden');
    }
    transform('ridge',-dx*.19,0,width,height);
    transform('shore',-dx,0,width,height);
    transform('ripples',-dx,floor-28,width,(H-floor+28)/122);
    transform('airplane',px,py,r);
    transform('cargo',X(p.x),Y(p.y),r);
    attr('boat',{visibility:rescue?'visible':'hidden'});
    if(rescue) transform('boat',X(p.boat),floor+2,r*(q.u<0?-1:1),r);
    const tag=(x,y,str,color,bg,len,suffix='')=>{
      const w=len*u,h=31*u, left=Math.max(6,Math.min(W-w-6,x-w/2));
      return `<rect x="${left}" y="${y-h/2}" width="${w}" height="${h}" rx="${8*u}" fill="${bg}"/>`+txt(left+w/2,y+5.4*u,str,color,'airBold')+suffix;
    };
    let guide='';
    if(!follow){
      guide=line(X(release),py+13*r,X(release),floor+25,ink,1.8,'stroke-dasharray="5 6" opacity=".72"');
      guide+=line(X(release)-7,floor+23,X(release)+7,floor+23,ink,2.1);
      if(ready && !rescue) guide+=tag(X(release),py+53*u,copy.zero,ink,'#fff9e6ea',s.lang==='en'?102:83);
    }
    html('originGuide',guide);
    let info='';
    if(ready) {
      const room=px < W*.58, left=room?px+105*r:px-129*r;
      const x=left+(room?0:-100*u), y=py-44*r;
      if(x+103*u<W-5 && x>4){
        info+=line(x,y,x+91*u,y,ink,3);
        info+=`<path d="M${x+83*u} ${y-6*u}L${x+94*u} ${y}L${x+83*u} ${y+6*u}" fill="none" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
        info+=txt(x+45*u,y-10*u,`${q.v} m/s`,ink,'airBold');
      }
      if(rescue){
        const b=X(p.boat);
        info+=tag(b,floor-85*u,`${q.u<0?'← ':''}${Math.abs(q.u)} m/s${q.u>0?' →':''}`,warm,ink,102);
      }
    } else {
      const x=Math.min(W-68*u,Math.max(68*u,px));
      if(q.a!==0 && p.t>0) info=tag(x,Math.max(20*u,py-108*r),`${+p.planeSpeed.toFixed(1)} m/s`,ink,'#fff9e9ee',100);
      if(q.a && t>=total-1e-6){
        const x1=X(p.plane), x2=X(p.x), y=py+70*u;
        guide+=line(x1,py+5,x1,floor-16,ink,1.8,'stroke-dasharray="4 5"');
        guide+=line(x1,y,x2,y,ink,2.4)+line(x2,y-6,x2,y+6,ink,2.4);
        info+=tag((x1+x2)/2,y-22*u,`+${p.x-p.plane} m`,ink,'#ffefd0',77);
        html('originGuide',guide);
      }
    }
    html('caption',info);
    const plot=moment=>{
      const pt=Flight.at(q,release,moment);
      return [follow?W/2+Flight.relative(pt)*scale:X(pt.x),Y(pt.y)];
    };
    const path=[];
    if(t>0) for(let j=0;j<=60;j++) path.push(plot(t*j/60).map(a=>a.toFixed(2)).join(' '));
    const curve=path.length?`<path d="M${path.join(' L')}"/>`:'';
    html('pathUnder',curve);html('pathLine',curve);
    let dots='';
    for(let sec=1;sec<t-.015;sec++){
      const [x,y]=plot(sec);
      dots+=`<circle cx="${x}" cy="${y}" r="5" fill="#fff3c9" stroke="#154c56" stroke-width="2.4"/>`;
    }
    html('plotDots',dots);
    let pin='';
    if(!rescue) {
      const bx=X(guess), by=floor+5, moved=phase!=='setup';
      if(bx>=-5&&bx<=W+5){
        if(!moved || Math.abs(bx-X(p.x))>32){
          pin+=`<g transform="translate(${bx} ${by}) scale(${u})" stroke-linejoin="round">
           <ellipse cx="0" cy="3" rx="28" ry="5.5" fill="#174f56" opacity=".48"/>
           <path d="M-17 1L-14 -10H14L17 1L12 6H-12Z" stroke="#87331f" stroke-width="2" fill="#ff613b"/>
           <path d="M-15 -5H15" stroke="#fff7d3" stroke-width="4"/>
           <path d="M0 -10V-45" stroke="#193e47" stroke-width="3"/>
           <path d="M1 -45L23 -38L1 -29Z" stroke="#a43b24" stroke-width="2" fill="#ff643c"/>
           <path d="M-28 4L-20 4M19 4H29" stroke="#eaf4d6" stroke-width="2.3" stroke-linecap="round"/>
          </g>`;
        }
        if(!moved || Math.abs(bx-X(p.x))>119*u || p.y>20){
          pin+=tag(bx,by-68*u,`${moved?copy.pin:copy.flag} ${guess} m`,warm,coral,(s.lang==='en'?132:116));
        }
      }
    } else if(ready) {
      pin=tag(X(release),py+51*u,`${copy.release} ${release} m`,warm,coral,s.lang==='en'?140:117);
    }
    html('aim',pin);
    let splash='';
    if(t>=total-1e-6){
      const x=X(p.x);
      splash=`<path d="M${x-31} ${floor+8}q20 3 62 0M${x-22} ${floor+14}h44" fill="none" stroke="#fff7d7" stroke-width="3" stroke-linecap="round"/>`;
      splash+=tag(x,floor-(rescue?83:57)*u,`${copy.landed} ${Math.round(p.x)} m`,warm,ink,s.lang==='en'?134:120);
    }
    html('impact',splash);
  }
  return {draw,pointer};
})();
