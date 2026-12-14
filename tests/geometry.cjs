'use strict';
// node tests/regression.cjs --geometry
// Instrument an in-memory copy for coverage checks. No instrumentation ships in the embed.
exports.observe = function observe(source) {
  function insert(anchor,code){
    if(source.split(anchor).length!==2)throw Error('Expected one '+anchor);
    source=source.replace(anchor,()=>code+'\n'+anchor);
  }
  insert('        if(!glyphPaths.length)', '        auditLetters.push({character,origin,kept:glyphPaths.length});');
  insert('    function makeGeometry(){','    const auditLetters=[];');
  insert('      // An unjoined face can', '      window.testField=field;');
  insert('window.Threadwork={',`
    window.testWord=(font,text)=>{
      state.font=font;state.text=clean(text);auditLetters.length=0;
      makeGeometry();
      return {paths,geometry,letters:auditLetters.slice(),monogram,scale:yarnScale(),crop:cropFrom,arc:l=>penArc(l).length,incompleteWord};
    };`);
  return source;
};

exports.run=async function geometryChecks(){
  const report=data=>fetch('/results',{method:'POST',body:JSON.stringify(data)});
  const failures=[];
  try{
    const frame=document.querySelector('iframe');
    await new Promise(resolve=>{frame.onload=resolve;frame.src='/text';});
    const w=frame.contentWindow;
    for(let i=0;i<250&&!w.Threadwork?.root.querySelector('#loading.done');i++)await new Promise(r=>setTimeout(r,80));
    if(!w.Threadwork?.root.querySelector('#loading.done'))throw Error('Fonts did not load');
    const fonts=w.Threadwork.debug().fonts;
    if(fonts.length!==6||fonts.some(f=>f.unavailable))throw Error('Missing lettering face');
    const lower='abcdefghijklmnopqrstuvwxyz';
    const pairs=[...lower+lower.toUpperCase()].flatMap(a=>[...lower].map(b=>a+b));
    const extra=["Eli","Elia","Olivia","Oliver","Olive","Ollie","Millie","Lila","Lily","Emilia","Julia","Felix","William","Philip","Alice","Ali","Alina","Billie","Ezra","Liam","Louis","Bella","Lulu","Ellie","Eliza","Peter","Carter","Baby","Ash","Cash","Sasha","Shiloh","Noah","Hannah","Asha","Ashlee","Claire","Clara","Grace","Harper","Arthur","Aaron","Max","Alex","Alexander","Axel","Fox","Tzvi","Tziporah","Tzedek","Rose","Thea","Thomas","Ethan","Haze","Lena","Zoë","José","John-Paul","O'Brien","Nora","Ava","Mason","Jacob","Meredith","Charlie","Owen","Theodore","Isabella","Alexandria","Aurora","Sebastian","Sophia","Charlotte","AlexanderJoseph","Maximilian","AlexandraRose","Evangeline","Elizabeth","Vincent","Maeve","Ava-Grace","McKenna","Gianna","Emily","Lou","Walt","Vera","Maya","Ella","Mary","Austin","Quinn","AB","WMA","ZOE","ALEX","JAMES","OLIVIA","III","A.B.","ILL","Lily-Rose","Jane","2026","Mary Jane","O’Brien","José","-z","'x","Ava Grace","A B","Gloria","Saul","Agnes","Melody","Rory","Mia","Chloé","Victoria","Henry","Elise","Elsie","Alicia","Cecilia","Jules","Isla","Jasmine","Violet","David","Aria","Hayden","Penny","Chase","Chloe"];
    const list=[...new Set([...pairs,...extra,'Cartex','Tzara','Tzuyu','Sofja','Sajjad','Ujjwal','ÉM','A B C','A B C D',"O'zel",'Anne-zara','Anna zoe','Lee.x','Léa','Aïcha','José-Luis','AlexandriaElizabeth','WWWWWWWWWWWWWWWWWWWW'])];
    const scales=new Map(),widths=new Map();
    const shaped=['ليلى','علي','محمد','مريم','سارة','نور','אביב','נועה','שרה','שרה א','ليان','ريم','Aaron نور','Ella שרה'];
    // A shaped word does not have independent glyph paths. Check that
    // every separate ink region with at least six pixels got thread.
    function covered(paths,{ink,w,ox,oy}){
      const left=ink.slice(),needle=new Uint8Array(ink.length);
      for(const l of paths)for(let j=0;j<l.length;j++){
        const a=l[j-1]||l[j],b=l[j],steps=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)));
        for(let k=0;k<=steps;k++){
          const x=Math.round(a.x+(b.x-a.x)*k/steps+ox),y=Math.round(a.y+(b.y-a.y)*k/steps+oy);
          needle[y*w+x]=1;
        }
      }
      const dirs=[-w-1,-w,-w+1,-1,1,w-1,w,w+1];
      for(let start=0;start<left.length;start++)if(left[start]){
        const stack=[start];left[start]=0;let hit=false;
        for(let j=0;j<stack.length;j++){
          const p=stack[j];if(needle[p])hit=true;
          for(const d of dirs)if(left[p+d]){left[p+d]=0;stack.push(p+d);}
        }
        if(stack.length>=6&&!hit)return false;
      }
      return true;
    }
    for(const [i,font] of fonts.entries()){
      const errors=[];
      const check=(ok,message)=>{if(!ok)errors.push(message);};
      for(const text of list){
        try{
          const {paths,geometry,letters,scale,arc,monogram,crop}=w.testWord(i,text);
          check(paths.length&&geometry&&paths.every(l=>l.length>1&&l.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y))),text+' invalid path');
          check(letters.every(v=>v.kept>0),text+' lost glyph');
          check(Number.isFinite(scale)&&scale>0&&(!scales.has(text)||scales.get(text)===scale),text+' yarn');
          scales.set(text,scale);
          if(text==='ÉM')check(monogram?.layout.length===2,'accented initials');
          if(i===4&&/^[BDFQTVW][xz]/.test(text)){
            check(letters[1].origin>40&&letters[0].kept>0&&paths.some(l=>l.some(p=>p.x<letters[1].origin-15)),text+' lost capital');
          }
          if(i===4&&text==='Cartex'||i===2&&text==='Claire'){
            const from=letters.find(l=>l.character===(i===4?'x':'r')).origin;
            check(!paths.some(l=>arc(l)<5&&Math.abs(l[0].x-from)<9&&Math.abs(l[0].y+20)<11),text+' stray link');
          }
          if(i===1&&['Cash','Ash','Ashlee','Sasha'].includes(text)){
            const x=letters.find(l=>l.character==='h').origin;
            check(paths.some(l=>l.some(p=>Math.abs(p.x-x-4)<4&&p.y>-9)),text+' missing h foot');
          }
          if(i===3&&['Eli','Olive','Elia','Julia','li','Philip','Billie'].includes(text)){
            const x=letters[text.indexOf('li')+1].origin;
            const rise=paths.find(l=>l.some(p=>p.x<x&&p.x>x-19&&p.y>-10)&&l.some(p=>Math.abs(p.x-x-19)<3&&p.y<-30));
            check(rise,text+' missing upswing');
          }
          if(i===3&&text==='Sofja')check(letters[3].kept===2,'fj dot');
          if(i===0&&text==='Felix'){
            const x=letters.at(-1).origin;
            const hit=paths.find(l=>l.some(p=>Math.abs(p.x-x)<8&&Math.abs(p.y+52)<4));
            const ramp=hit?.filter(p=>Math.abs(p.x-x)<22&&p.y<-30&&p.y>-72);
            check(ramp?.length>12&&ramp.every((p,k)=>k===0||(p.x-ramp[k-1].x)*(p.y-ramp[k-1].y)<0),'ix reversal');
          }
          if(['Peter','Elizabeth','Tzvi','WMA'].includes(text)){
            const box=crop(w.Threadwork.debug().inkBounds());
            check(!widths.has(text)||widths.get(text)===box.cw,text+' zoom');
            widths.set(text,box.cw);
          }
        }catch(e){errors.push(text+' '+e.message);}
      }
      for(const text of shaped){
        const r=w.testWord(i,text);
        check(r.geometry&&!r.incompleteWord&&r.paths.length&&covered(r.paths,w.testField),text+' missing ink');
      }
      await report({test:font.name+' '+(list.length+shaped.length)+' inputs, '+errors.length+' errors',failures:errors.slice(0,20)});
    }
  }catch(e){failures.push(e.message);}
  await report({test:'test environment',failures});
  await report({done:true});
};
