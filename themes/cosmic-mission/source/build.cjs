const fs=require('fs'),path=require('path'),dir=path.resolve(__dirname,'..'),m=require('../theme.json')
const black='192036',ink='0b1124',white='fff7ed',gold='ffb532',red='ec4952',pink='fa8cb4',blue='4189fa',mint='48edcb',steel='96a6c5',purple='9756e4',green='36ab68',orange='ff822c',brown='663932',ice='a8f5ff'
const colors=[[blue,'83e532','df95fc',orange,'ffd239',white,red,'0dd3ed'],[blue,gold,black,purple,white,green,red,steel],['2665ef','bb6add',white,orange,pink,green,gold,'414b68'],[white,'f58d33','403954','ffdbb0',black,'9c9caf','aa6b47',white],[steel,purple,green,pink,'85432c',gold,orange,'302944']]
function make(t,i,name,helper,clips){
let d={asset:{version:'2.0',generator:'Crewdeck Companions'},scene:0,scenes:[{nodes:[0]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[],animations:[]},chunks=[],len=0,cache={},mat={},shapes={}
function acc(a,n,idx=false){
let b=Buffer.from(idx?new Uint16Array(a).buffer:new Float32Array(a).buffer),v=d.bufferViews.push({buffer:0,byteOffset:len,byteLength:b.length})-1
chunks.push(b);len+=b.length;if(len%4){chunks.push(Buffer.alloc(4-len%4));len+=4-len%4}
let min=Array(n).fill(Infinity),max=min.map(()=>-Infinity)
a.forEach((x,j)=>{x=Math.fround(x);min[j%n]=Math.min(min[j%n],x);max[j%n]=Math.max(max[j%n],x)})
return d.accessors.push({bufferView:v,componentType:idx?5123:5126,count:a.length/n,type:['','SCALAR','','VEC3','VEC4'][n],min,max})-1}
function shape(k){
if(shapes[k])return shapes[k]
let p=[],no=[],ix=[],N=k===1?6:4
// Six oriented patches of a rounded cube or sphere
for(let f=0;f<6;f++){
let axis=f%3,s=f<3?1:-1,start=p.length/3
for(let a=0;a<=N;a++)for(let b=0;b<=N;b++){
let q=[];q[axis]=s;q[(axis+1)%3]=(2*b/N-1)*s;q[(axis+2)%3]=2*a/N-1
let core=q.map(x=>Math.max(k-1,Math.min(1-k,x))),v=q.map((x,h)=>x-core[h]),norm=v.map(x=>x/Math.hypot(...v))
p.push(...core.map((x,h)=>x+k*norm[h]));no.push(...norm)
let u=start+a*(N+1)+b;if(a<N&&b<N)ix.push(u,u+1,u+N+1,u+1,u+N+2,u+N+1)
}}
return shapes[k]={attributes:{POSITION:acc(p,3),NORMAL:acc(no,3)},indices:acc(ix,1,true)}}
function mesh(k,c,detail){let label=c==="accent"?(helper?"TypeColor":"StatusColor"):(detail?"NoOutline_":"Paint_")+c;c=c==="accent"?mint:c;
let key=k+label;if(cache[key]!=null)return cache[key]
if(mat[label]==null){let rgb=c.match(/../g).map(x=>(parseInt(x,16)/255)**2.2)
mat[label]=d.materials.push({name:label,pbrMetallicRoughness:{baseColorFactor:[...rgb,1],roughnessFactor:.64,metallicFactor:.04},emissiveFactor:[mint,ice].includes(c)?rgb.map(x=>x*.45):[0,0,0]})-1}
return cache[key]=d.meshes.push({primitives:[{...shape(k),material:mat[label]}]})-1}
let parent=null
function node(name,x,y,z,opt={}){let id=d.nodes.push({name,translation:[x,y,z],...opt})-1;if(parent!==null){let a=d.nodes[parent];(a.children||(a.children=[])).push(id)}return id}
const quat=(r,axis=2)=>[0,1,2,3].map(x=>x===3?Math.cos(r/2):x===axis?Math.sin(r/2):0)
function part(k,c,x,y,z,w,h=w,l=w,r=0){return node('Part '+d.nodes.length,x,y,z,{mesh:mesh(k,c,Math.min(w,h)<.094||c===ink||c===pink&&t===3),scale:[w,h,l],rotation:quat(r)})}
const ball=(...args)=>part(1,...args),box=(...args)=>part(.44,...args),both=fn=>[-1,1].forEach(fn)
const c=colors[t][i],skin=['ffcb98','ae6244','ffc389','d38b63','794232','ffd1ab','eaa273','f5b990'][i],hair=['1d2543','482328','291d2d','432746','24192c','c64721','773119','382935'][i],sc=[blue,red,purple,'20bdb7',red,gold,green,purple][i]
parent=node(name,0,1.13,0);let pivot=parent;parent=node("Torso",0,-1.13,0);let body=parent
box(t===3?c:black,0,.48,0,.37,.22,.26)
both(s=>{box(t===3?c:black,s*.215,.28,0,.175,.225,.19);box(t===3?white:t===1?white:c,s*.23,.137,.065,.212,.135,.285)})
box(c,0,.79,0,.45,.385,.314)
if(t===3)ball(white,0,.75,.266,.28,.3,.09)
else if(t===1){box(black,0,.77,.32,.155,.125,.02);box("accent",0,.77,.35,.105,.083,.021);both(s=>box(white,.11*s,1,.32,.016,.1,.015,s*.12))}
else{box(t===4?brown:black,0,.78,.315,.265,.147,.04);box("accent",0,.78,.365,.15,.088,.024)}
if(t===2)box(steel,0,.94,-.32,.56,.42,.23)
if(t===3){ball(c,.47,.53,-.28,.39,.119,.12,.4);ball(c,.78,.84,-.28,.122,.35,.122,-.22);ball(white,.845,1.13,-.28,.125,.16,.125)}
let arms=[]
both(s=>{parent=body;let a=node(s>0?'Wave arm':'Left arm',s*.48,1,0);arms.push(a);parent=a
box(c,s*.045,-.22,0,.158,.29,.175,s*.16);ball(t===1?skin:t===4?brown:white,s*.09,-.49,.03,.222,.22,.207)})
parent=body;let head=node('Head',0,1.18,0);parent=head
const eyes=(z,col=ink,y=.51)=>both(s=>{ball(col,s*.235,y,z,.082,.108,.06);ball(white,s*.235-.017,y+.041,z+.046,.019)})
const smile=(z,y=.343)=>both(s=>ball(ink,s*.044,y,z,.058,.016,.017,.26*s))
if(t===0||t===2){
let bot=t===0
if(bot){box(c,0,.55,0,.747,.577,.552);box(black,0,.515,.49,.665,.423,.13);box(ink,0,.52,.59,.59,.348,.062)}
else{ball(c,0,.57,0,.817,.749,.716);ball(black,0,.584,.272,.747,.645,.555);ball(ink,0,.58,.36,.696,.589,.5);ball(ice,-.34,.94,.685,.14,.043,.024,.54);box(steel,0,.042,0,.58,.104,.5)}
both(s=>{box(black,s*.755,.53,0,.111,.255,.25);box(c,s*.846,.53,0,.077,.18,.176);box(bot?[ice,'afff60','feaaff',gold,gold,white,ice,ice][i]:[ice,pink,ice,gold,pink,'aeff69',gold,ice][i],s*.23,.509,bot?.665:.834,.077,.145,.044,bot&&[3,6].includes(i)?s*.32:0)})
if(bot){
if([0,2,7].includes(i)){box(black,0,1.235,0,.066,.165,.04);ball(c,0,1.4,0,.109);if(!i)box(blue,0,1.39,0,.57,.074,.12)}
if(i===1)both(s=>{ball(brown,s*.29,1,.37,.24,.21,.16);ball(gold,s*.29,1,.47,.203,.18,.12);ball(blue,s*.29,1,.55,.154,.132,.08)})
if(i===4)both(s=>{box(black,s*.34,1.19,0,.04,.133,.04,s*-.3);ball(gold,s*.39,1.31,0,.1)})
if(i===3||i===6)box(i===3?steel:white,0,1.079,0,.097,.092,.488)
if(i===5)both(s=>box(black,s*.28,1.107,.12,.039,.033,.255))
}else{box(i===2?red:white,0,1.267,.1,.122,.049,.121);both(s=>box(white,s*.81,.57,.2,.054,.12,.041))}
}else if(t===3){
let patch=['ffd9e1','b74e23','756782','935039',white,'5f5b70',brown,orange][i]
both(s=>{box(c,s*.495,1.04,0,.197,.327,.17,-s*.36);ball(pink,s*.52,1.113,.165,.105,.201,.06,-s*.36)})
ball(c,0,.593,0,.786,.671,.592)
if([1,5,6].includes(i))for(let j=-1;j<=1;j++)ball(patch,j*.157,1.034,.407,.052,.147,.06,j*-.26)
if(i===7||i===3)both(s=>ball(s===1&&i===7?black:patch,s*.33,.762,.427,.277,.314,.108))
both(s=>{ball(white,s*.107,.385,.523,.164,.117,.079);for(let j of [0,1])ball(black,s*.601,.416+j*.091,.417,.196,.015,.021,s*(j?.13:-.12))})
eyes(.57,i===2?gold:ink,.621);ball(pink,0,.447,.623,.081,.047,.034);smile(.605,.329)
ball(sc,0,.014,0,.506,.144,.435);ball(sc,0,-.102,.371,.198,.192,.062);ball("accent",0,-.073,.44,.101)
}else{
let guild=t===4,h=guild?['683c23','f1e2dd','df952e','fb8cb2','ae3e10','f9b633','ec7835',black][i]:hair
ball(h,0,.72,-.147,.761,.755,.604)
ball(guild?'ffc396':skin,0,.584,.023,.669,.642,.569)
both(s=>{ball(guild?'ffc396':skin,s*.645,.49,0,.117,.16,.122);ball(h,s*.59,.884,.16,.14,.312,.231,s*.23)})
eyes(.56);smile(.56);both(s=>ball(h,s*.235,.692,.567,.103,.023,.022,-s*.07))
for(let j=-2;j<=2;j++)ball(h,.214*j,1.062-.026*j*j,.358,.246,.186,.183,j*.19+.25)
if(!guild){
if(i===0){both(s=>box(blue,s*.741,.594,0,.137,.243,.244));ball(blue,0,1.23,-.06,.654,.258,.33)}
if([1,3,5,7].includes(i))both(s=>{for(let j=0;j<4;j++)ball(h,s*(.625+.05*Math.sin(j)),.91-j*.244,-.112,.256,.273,.294)})
if([1,5].includes(i))ball(h,.218,1.345,-.14,.375,.33,.362)
if(i===2){ball(black,0,1.162,0,.777,.392,.599);box(black,.08,1.068,.518,.741,.059,.378);box(white,0,1.236,.59,.115,.065,.022)}
}
if((!guild&&[1,4].includes(i))||(guild&&i===5)){let g=!guild&&i===1?gold:black;both(s=>{for(let n of [-1,1]){box(g,s*.261,.51+n*.158,.61,.202,.022,.026);box(g,s*.261+n*.185,.51,.61,.023,.17,.024)}});box(g,0,.536,.61,.075,.021,.021)}
if((!guild&&i===6)||(guild&&[4,1].includes(i))){ball(h,0,.197,.32,.508,.294,.251);both(s=>ball(h,s*.125,.343,.562,.174,.069,.052,-s*.25))}
if(guild){
ball(c,0,.035,0,.56,.131,.464);ball(gold,0,.012,.47,.104)
if([0,2,7].includes(i)){ball(c,0,.887,-.088,.821,.666,.668);both(s=>box(c,s*.664,.543,.159,.124,.521,.401));box(c,0,.986,.424,.668,.119,.204);if(!i){box(steel,0,1.18,.59,.062,.287,.072);for(let j=-2;j<=2;j++)box(black,j*.168,1.156,.564,.032,.09,.06)}}
if(i===7)box(black,0,.265,.499,.54,.159,.119)
if(i===1){ball(c,0,1.068,0,1.004,.093,.817);for(let j=0;j<7;j++)ball(j===1?gold:c,.055*j,1.155+.122*j,0,.657-.08*j,.16,.55-.065*j)}
if(i===3){box(gold,0,.962,.544,.588,.051,.069);box(purple,0,.957,.628,.117,.117,.041,.785)}
if(i===6)both(s=>{ball(brown,s*.268,1.071,.524,.26,.235,.127);ball(gold,s*.268,1.071,.59,.22,.195,.114);ball(blue,s*.268,1.071,.663,.169,.149,.088)})
}
}
const eyesToBlink=d.nodes.map((o,j)=>o.scale&&(o.scale[0]===.082||o.scale[0]===.077&&o.scale[1]===.145||o.scale[0]===.019)?j:-1).filter(x=>x>=0)
const props={}
function prop(action,x,y,z,fn){
 if(!clips.some(c=>c.replace(/[2-9]$/,'')===action))return
 parent=body;let id=node(action+' prop',x,y,z,{scale:[.001,.001,.001]});props[action]=id;parent=id;fn()
}
prop('Wave',.93,1.54,.61,()=>{box(black,0,.01,0,.046,.51,.058);box(red,.18,.302,0,.235,.158,.082);box(white,.18,.3,.09,.055,.102,.02)})
prop('Work',0,.688,.72,()=>{box(black,0,0,0,.693,.375,.074);box(steel,0,-.37,.03,.76,.055,.121);box(mint,0,0,.087,.116,.115,.022,.785)})
prop('Type',0,.55,.707,()=>{box(black,0,0,0,.729,.115,.18);for(let k=-3;k<=3;k++)box(white,.18*k,.065,.136,.07,.06,.055)})
prop('Plan',-.793,1.184,.624,()=>{box(brown,0,0,0,.34,.475,.079,.1);box(white,0,0,.074,.281,.402,.041,.1);box(gold,-.04,.407,.09,.134,.064,.04);for(let k=-1;k<=1;k++)box(black,0,k*.16,.124,.18,.028,.017,.1)})
prop('Hammer',.925,1.469,.59,()=>{box(brown,0,0,0,.075,.454,.067);box(steel,0,.39,0,.34,.17,.105);box(black,0,.39,.11,.081,.14,.023)})
prop('Search',.875,1.525,.736,()=>{box(brown,0,-.18,0,.068,.285,.073);ball(black,0,.186,0,.37,.369,.073);ball(ice,0,.186,.05,.271,.272,.066);ball(white,-.085,.275,.106,.074)})
prop('Wait',-.956,1.314,.562,()=>{box(black,0,0,0,.171,.287,.12);box(black,-.107,.35,0,.046,.202,.05);box(ice,0,.114,.125,.121,.075,.022);box(gold,0,-.104,.132,.085,.045,.02)})
prop('Think',-.927,1.835,.33,()=>{ball(gold,0,0,0,.22,.23,.218);box(black,0,-.219,0,.102,.07,.09);ball(white,-.061,.075,.195,.052)})
const pose={
Idle:[.12,.12,0,0],Think:[.22,2.65,-.17,.04],Work:[.93,.93,0,.23],Wait:[2.13,.34,.19,0],
Wave:[.29,2.16,.108,0],Done:[2.08,2.08,0,-.1],Fail:[1.5,1.5,0,.23],Doze:[-.46,-.46,.31,.32],Rest:[.44,.44,0,.14],
Plan:[1.67,.48,-.099,.075],Type:[.38,.38,0,.15],Hammer:[.55,2.05,.13,0],Search:[1.22,2.35,-.143,.04]}
// Variants: <Action>2..5 share the pose of <Action>, with another rhythm and length and one move of their own:
// 2 double bounce, 3 looks around, 4 a hop, 5 a side-to-side sway. Variants of a fall land on the other side.
const waves={1:[0,0,.93,-.31,.72,0,0,0],2:[0,.55,-.35,.55,-.35,.4,0,0],3:[0,.3,.6,.9,.6,.3,0,0],4:[0,0,0,.95,-.5,.3,-.1,0],5:[0,.8,.8,0,-.6,-.6,0,0]}
const lengths={1:3.8,2:4.6,3:5.4,4:3.4,5:6.2}
for(let action of clips){
 const base=action.replace(/[2-9]$/,''),vn=Number(action.slice(base.length)||1)
 const channels=[],samplers=[],once=['Fail','Rest'].includes(base),sec=once?1.38*(1+.12*(vn-1)):lengths[vn]+(base==='Idle'?1.8:0)
 function track(id,path,values,times){let a=values.map(v=>Array.isArray(v)?v:quat(v)),n=a[0].length
 if(!once&&a[0].some((x,i)=>x!==a.at(-1)[i]))throw Error('loop '+action)
 channels.push({sampler:samplers.length,target:{node:id,path}})
 samplers.push({input:acc((times||a.map((_,k)=>k/(a.length-1))).map(x=>x*sec),1),output:acc(a.flat(),n),interpolation:'LINEAR'})}
 const [left,right,lean,nod]=pose[base],beat=[0,.22,.31,.39,.47,.59,.77,1],wave=waves[vn],is=s=>base===s,look=[0,0,1,1,-1,-1,0,0]
 function motion(id,path,fn){track(id,path,wave.map(fn),beat)}
 motion(pivot,'translation',(v,j)=>[0,1.13+(once?-[0,0,.05,.155,.12,.13,.13,.13][j]:is('Done')?.195*v:vn===4?.16*Math.max(0,v):is('Idle')?.06*v:.031*v),0])
 if(once)track(pivot,'scale',[[1,1,1],[1,1,1],[1.08,.61,1],[1,.73,1],[1,.69,1]],[0,.15,.4,.54,1])
 if(is('Fail'))track(pivot,'rotation',[0,0,-.99,-.71,-.82].map(r=>vn%2?r:-r),[0,.19,.46,.59,1])
 if(vn===5&&!once)motion(body,'rotation',v=>.11*v)
 if(is('Idle'))motion(body,'scale',v=>[1,1+.03*Math.abs(v),1]) // breathing
 if(is('Doze'))motion(pivot,'rotation',v=>.24+.074*v)
 motion(head,'rotation',(v,j)=>once?quat([0,0,.25,.48,.43,.43,.43,.43][j],vn%2?0:2):vn===3?quat(.38*look[j],1):is('Idle')?quat([0,0,.28,.22,.22,0,0,0][j],1):lean?lean+.11*v:quat(nod+.135*v,0))
 for(let id of eyesToBlink){
 let [x,y,z]=d.nodes[id].scale
 track(id,'scale',(is('Doze')?[.12,.12,.12,.12,.12,.12]:once?[1,1,.12,.12,.12,.12]:[1,1,.09,1,1,1]).map(h=>[x,y*h,z]),[0,.29,.312,.344,.6,1])}
 for(let [k,id] of arms.entries()){
 let sign=k?1:-1,init=k?right:left
 motion(id,'rotation',(v,j)=>sign*(init+(once?(j<2?-init+.14:0):v*(is('Wave')&&k?.42:is('Done')?.145:is('Hammer')&&k?-.76:is('Type')||is('Work')?sign*.29:.11))))
 motion(id,'translation',(v,j)=>[sign*(is('Done')?.563:is('Type')?.21:is('Think')&&k?.22:is('Wave')&&k?.57:.474),1+(is('Work')||is('Type')?.112*v*sign:is('Think')&&k?-.2:0),is('Type')?.686:is('Work')?.49:init>1.5?.577:.123])}
 if(props[base]!=null){
 let id=props[base];track(id,'scale',[[1,1,1],[1,1,1]])
 motion(id,'rotation',v=>is('Hammer')?-.61*v:is('Wave')?.21*v:.056*v)
 if(is('Search')||is('Think')){let [x,y,z]=d.nodes[id].translation;motion(id,'translation',v=>[x-(is('Search')?.343*v:0),y+.099*v,z])}}
 d.animations.push({name:action,channels,samplers})
}
d.buffers=[{byteLength:len}]
let b=Buffer.from(JSON.stringify(d));b=Buffer.concat([b,Buffer.alloc((4-b.length%4)%4,32)])
const u=x=>Buffer.from(new Uint32Array([x]).buffer)
return Buffer.concat([Buffer.from('glTF'),u(2),u(28+b.length+len),u(b.length),Buffer.from('JSON'),b,u(len),Buffer.from('BIN\0'),...chunks])}

for(const [role,i,name,helper,clips] of [['captain',0,'Orion',false,m.animations],['helper',3,'Comet',true,m.helperAnimations]]) fs.writeFileSync(path.join(dir,role+'.glb'),make(2,i,name,helper,Object.values(clips).flat()))
