// kits/core.js: subject-independent pieces of the course factory: question templates, fixed/fact questions, whiteboard pieces, registries.
// Subject kits (kits/math.js, kits/arabic.js ...) add generators to GEN, labs to LAB, helpers to HELP.
const GEN={},LAB={};
// ================= template generator =================
// {tpl:'What is ${a} + ${b}?', v:{a:[2,9], b:{pick:['x','y']}}, pre:'var c=a*b', ok:'c<50', a:'expr', w:['expr',['expr','hint ${a}']], h:['hint ${a}']}
// every string is evaluated as JS (tpl/hints as template literals) with the vars + helpers in scope.
const HELP={ri,pick,shuffle,Math};   // subject kits add their helpers: Object.assign(HELP,{...})
function tplGen(S){
  const names=Object.keys(S.v||{}),W=(S.w||[]).map(w=>Array.isArray(w)?`[${w[0]},\`${w[1]}\`]`:w);
  const F=new Function('H','V','with(H){with(V){'+(S.pre||'')+';if(!('+(S.ok||'true')+'))return null;return {q:`'+S.tpl+'`,a:('+S.a+'),w:['+W.join(',')+'],h:['+(S.h||[]).map(h=>'`'+h+'`').join(',')+']};}}');
  return n=>{for(let t=0;t<60;t++){const V={};names.forEach(k=>{const d=S.v[k];V[k]=Array.isArray(d)?ri(d[0],d[1]):pick(d.pick);});
    const r=F(HELP,V);if(!r)continue;const a=String(r.a),w=r.w.map(x=>Array.isArray(x)?[String(x[0]),x[1]]:String(x)).filter(x=>(Array.isArray(x)?x[0]:x)!==a);
    if(new Set(w.map(x=>Array.isArray(x)?x[0]:x)).size>=n-1)return mk(r.q,a,w,r.h,n);}
    throw new Error('tplGen: cannot build '+S.tpl);};
}
const staticGen=S=>n=>mk(S.q,S.a,S.w,S.h||[],n);
const factsGen=list=>factQ(list.map(S=>[S.q,S.a,S.w,S.h||[]]));

// ================= whiteboard pieces (flow.js draws them with a pen, in time with the narration of the card) =================
// ================= whiteboard pieces (flow.js draws them with a pen, in time with the narration of the card) =================
// a,b = start/end as a fraction (0..1) of the card's narration segment. Use inside a card: BD.svg(330,150, BD.iv(...), BD.text(...))
const BD={
 svg:(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" class="nlsvg bdsvg" role="img" aria-label="whiteboard drawing">${body}<text class="bdpen" x="0" y="0" font-size="20" style="opacity:0">✏️</text></svg>`,
 line:(x1,y1,x2,y2,a,b,c,w)=>`<path class="bd" data-a="${a}" data-b="${b}" pathLength="1" d="M${x1} ${y1}L${x2} ${y2}" stroke="${c||'currentColor'}" stroke-width="${w||3}" fill="none" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="0"/>`,
 text:(x,y,s,a,b,c,sz)=>`<text class="bd bdt" data-a="${a}" data-b="${b}" x="${x}" y="${y}" fill="${c||'currentColor'}" font-size="${sz||16}" font-weight="700" font-family="'Segoe Print','Bradley Hand','Comic Sans MS',cursive">${s}</text>`,
 dot:(x,y,filled,a,b,c)=>`<circle class="bd" data-a="${a}" data-b="${b}" cx="${x}" cy="${y}" r="6" fill="${filled?c:'#fff'}" stroke="${c}" stroke-width="3"/>`
};
