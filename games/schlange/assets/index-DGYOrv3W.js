import{a as e,c as t,d as n,f as r,h as i,i as a,l as o,m as s,n as c,o as l,p as u,r as d,s as f,t as p,u as m}from"./net-CeQ90fme.js";import{C as ee,E as te,S as h,T as g,_,a as ne,b as re,c as ie,d as ae,f as oe,g as v,h as se,i as ce,l as le,m as ue,n as de,o as fe,p as pe,r as me,s as he,t as ge,u as _e,v as ve,w as ye,x as be,y as xe}from"./three-BdsmfcoH.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var Se={Ping:`ping`,DirectionInput:`direction_input`},Ce={InvalidInput:4011,RateLimited:4012};r({seq:n().int().min(0),angle:n().finite().min(-Math.PI).max(Math.PI)}),r({clientTime:n().finite().min(0)});var we=r({simulationHz:n().int().min(10).max(120).default(30),patchHz:n().int().min(5).max(60).default(20),inputHz:n().int().min(20).max(30).default(20),interpolationDelayMs:n().int().min(0).max(500).default(100),renderTargetFps:n().int().min(30).max(240).default(60),maxClients:n().int().min(1).max(200).default(20)});r({SIMULATION_HZ:a().int().min(10).max(120).optional(),PATCH_HZ:a().int().min(5).max(60).optional(),INPUT_HZ:a().int().min(20).max(30).optional(),INTERPOLATION_DELAY_MS:a().int().min(0).max(500).optional(),RENDER_TARGET_FPS:a().int().min(30).max(240).optional(),MAX_CLIENTS:a().int().min(1).max(200).optional()});function Te(e={}){return we.parse(e)}var Ee=`schlange_garden`;Te({simulationHz:30,patchHz:20,inputHz:30,interpolationDelayMs:100,renderTargetFps:60,maxClients:20});var y=n().finite().positive(),De=r({arenaRadius:n().finite().min(600).max(2e4),foodCount:n().int().min(0).max(2e4),dropCount:n().int().min(16).max(2e4),foodRegrowMs:n().finite().min(0),population:n().int().min(0).max(100),startMass:y,maxMass:y,baseRadius:y,maxRadius:y,radiusExponent:y,baseLength:y,lengthFactor:y,lengthExponent:y,maxLength:y,pointSpacing:y,speed:y,boostSpeed:y,acceleration:y,turnRate:y,boostMinMass:y,boostBurnFlat:n().finite().min(0),boostBurnShare:n().finite().min(0).max(1),eatReachFactor:y,eatReachFlat:n().finite().min(0),magnetReach:y,headHitShare:n().finite().min(.1).max(1),spawnProtectionMs:n().finite().min(0),remainsShare:n().finite().min(0).max(1),loopMinArea:y,loopCooldownMs:n().finite().min(0),loopFoodFactor:y,tangleMs:n().finite().min(0),powerUpCount:n().int().min(0).max(50),powerUpRespawnMs:n().finite().min(0),magnetMs:y,nectarMs:y,moltKeepShare:n().finite().min(.1).max(1),goldIntervalMs:y,goldMass:y}),Oe=Object.freeze({arenaRadius:3e3,foodCount:2e3,dropCount:2e3,foodRegrowMs:5e3,population:18,startMass:10,maxMass:2e4,baseRadius:12,maxRadius:46,radiusExponent:.21,baseLength:110,lengthFactor:9,lengthExponent:.82,maxLength:8400,pointSpacing:12,speed:195,boostSpeed:385,acceleration:1400,turnRate:4.8,boostMinMass:12,boostBurnFlat:3,boostBurnShare:.02,eatReachFactor:1.5,eatReachFlat:14,magnetReach:190,headHitShare:.6,spawnProtectionMs:2500,remainsShare:.75,loopMinArea:14e3,loopCooldownMs:3e3,loopFoodFactor:2,tangleMs:3500,powerUpCount:9,powerUpRespawnMs:9e3,magnetMs:12e3,nectarMs:6e3,moltKeepShare:.6,goldIntervalMs:5e4,goldMass:80}),b={Berry:0,Fruit:1,Remains:2,Dropping:3},x={Magnet:0,Nectar:1,Molt:2,GoldenApple:3};function ke(e,t){return Math.min(t.maxRadius,t.baseRadius*Math.max(1,e/t.startMass)**+t.radiusExponent)}function Ae(e,t){return Math.min(t.maxLength,t.baseLength+t.lengthFactor*e**+t.lengthExponent)}function je(e,t,n){let r=Math.min(t*.6,e*13),i=Math.max(0,Math.min(1,(t-n)/r)),a=Math.min(1,n/(e*2.4));return e*i**.62*(.84+.16*a*a*(3-2*a))}function Me(e,t){return ke(e,t)*t.eatReachFactor+t.eatReachFlat}function Ne(e,t){let n=(ke(e,t)/t.baseRadius)**.62;return{halfWidth:760*n,halfHeight:428*n}}function Pe(e,t){let{halfWidth:n,halfHeight:r}=Ne(e,t);return Math.hypot(n,r)+160}function Fe(e){let t=0,n=e.length;for(let r=0,i=n-2;r<n;i=r,r+=2)t+=(e[i]??0)*(e[r+1]??0)-(e[r]??0)*(e[i+1]??0);return Math.abs(t)/2}var S={Bands:0,Diamonds:1,Stripes:2,Zigzag:3,Spots:4,Scales:5},C=[{name:`Coral`,pattern:S.Bands,base:0xf0442e,accent:1841698,detail:0xffe08a},{name:`Emerald`,pattern:S.Spots,base:3130475,accent:0xf2fff0,detail:813893},{name:`Sunbeam`,pattern:S.Scales,base:0xffc531,accent:0xff8a1f,detail:0xfff3b8},{name:`Adder`,pattern:S.Zigzag,base:0xd9d3c0,accent:2828848,detail:9406324},{name:`Blue racer`,pattern:S.Stripes,base:3116287,accent:0xc4ecff,detail:1328808},{name:`Diamondback`,pattern:S.Diamonds,base:0xd9985a,accent:7027234,detail:0xffe7bd},{name:`Orchid`,pattern:S.Diamonds,base:0xf26bb5,accent:8003435,detail:0xffd9ef},{name:`Milk snake`,pattern:S.Bands,base:0xfff3e0,accent:0xd8352a,detail:2301734},{name:`Mangrove`,pattern:S.Bands,base:3354716,accent:0xffd23c,detail:7301560},{name:`Garter`,pattern:S.Stripes,base:2064248,accent:0xffe55c,detail:0xff6b4a},{name:`Lavender`,pattern:S.Scales,base:0xa98bff,accent:6964696,detail:0xf0e6ff},{name:`Moonviper`,pattern:S.Zigzag,base:8381414,accent:1333880,detail:0xffffff}],Ie={Ready:`ready`,Input:`input`,Respawn:`respawn`},Le={Welcome:`welcome`,Snapshot:`snap`,Death:`death`,News:`news`},Re=4013;r({seq:n().int().min(1).max(0xffffffff),angle:n().finite().min(-Math.PI).max(Math.PI),boost:t(),viewTick:n().finite().min(0).optional()}),i([f(),l(),u({})]);var ze=n().int().min(0).max(C.length-1);u({skin:ze.optional()}),r({name:s().max(200).optional(),skin:ze.optional()}).nullish().transform(e=>({name:e?.name??``,skin:e?.skin}));var Be=r({playerId:n().int().min(1).max(65535),simulationHz:n().positive(),patchHz:n().positive(),interpolationDelayMs:n().min(0),reconnectWindowSeconds:n().min(0),gameplay:De}),Ve=r({cause:e([`snake`,`wall`]),killerName:s(),killerSkin:n().int().min(0),mass:n(),peakMass:n(),rank:n().int(),playerCount:n().int(),survivedMs:n(),kills:n().int(),loops:n().int(),bestLoop:n().int()}),He=o(`type`,[r({type:m(`kill`),killerId:n().int(),killerName:s(),victimId:n().int(),victimName:s()}),r({type:m(`goldSpawned`)}),r({type:m(`goldEaten`),playerId:n().int(),name:s()}),r({type:m(`newLeader`),playerId:n().int(),name:s()})]);function Ue(e){let t=e.normalize(`NFC`).replace(/\s+/gu,` `).replace(/[\p{C}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}\u2800]/gu,``).replace(/\s+/gu,` `).trim();return Array.from(t).slice(0,16).join(``).trim()}var We=[`Mossy`,`Velvet`,`Sly`,`Lucky`,`Sleepy`,`Swift`,`Golden`,`Midnight`],Ge=[`Noodle`,`Viper`,`Mamba`,`Ribbon`,`Boa`,`Cobra`,`Twist`,`Fang`];function Ke(e){let t=t=>t[Math.floor(e()*t.length)]??`Viper`;return`${t(We)} ${t(Ge)}`.slice(0,16)}function w(e){let t=e-Math.PI*2*Math.floor((e+Math.PI)/(Math.PI*2));return t<=-Math.PI?Math.PI:t}function qe(e,t,n,r){return!t&&(n||e>r.boostMinMass)}function Je(e,t){return t.turnRate/(1+(ke(e,t)-t.baseRadius)/42)}function Ye(e,t,n,r,i){let a=t.boost?i.boostSpeed:i.speed,o=i.acceleration*r;e.speed+=Math.max(-o,Math.min(o,a-e.speed));let s=Je(n,i)*r,c=w(t.angle-e.angle);e.angle=w(e.angle+Math.max(-s,Math.min(s,c))),e.x+=Math.cos(e.angle)*e.speed*r,e.y+=Math.sin(e.angle)*e.speed*r}var T={Full:1,Boosting:2,Protected:4,Tangled:8,Magnet:16,Nectar:32,Molt:64},Xe={OutOfView:0,Died:1},Ze=1,Qe=2,$e=100;function et(e){if(e>b.Dropping)throw RangeError(`Unknown food kind ${e}`);return e}function tt(e){if(e>x.GoldenApple)throw RangeError(`Unknown item kind ${e}`);return e}function nt(e,t){let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=t+$e,i=0,a=()=>{let e=n.getUint8(i);return i+=1,e},o=()=>{let e=n.getUint16(i,!0);return i+=2,e},s=()=>{let e=n.getUint32(i,!0);return i+=4,e},c=()=>{let e=n.getFloat32(i,!0);return i+=4,e},l=()=>o()/65535*r*2-r,u=(e,t)=>{let n=[];for(let r=0;r<e;r+=1)n.push(t());return n},d=s(),f=s(),p=a(),m=o(),ee=l(),te=l(),h=(p&Qe)===0?null:{x:c(),y:c(),angle:c(),speed:c()},g=o(),_=o(),ne=o(),re=o(),ie=o(),ae=o(),oe=o(),v={tick:d,ackSeq:f,reset:(p&Ze)!==0,own:h,leaderId:m,leaderX:ee,leaderY:te,items:u(g,()=>({id:o(),kind:tt(a()),x:l(),y:l()})),snakes:u(_,()=>({id:o(),flags:a(),x:l(),y:l(),angle:o()/65535*Math.PI*2-Math.PI,mass:c(),pointSeq:s(),points:u(o()*2,l)})),gone:u(ne,()=>({id:o(),reason:a()===Xe.Died?Xe.Died:Xe.OutOfView})),foodAdds:u(re,()=>({index:o(),x:l(),y:l(),kind:et(a()),tint:a()})),foodRemoves:u(ie,()=>({index:o(),eaterId:o(),looped:a()===1})),loops:u(ae,()=>({snakeId:o(),pointCount:o(),foodCount:o(),caughtCount:a()})),molts:u(oe,()=>({snakeId:o(),x:l(),y:l()}))};if(i!==e.byteLength)throw RangeError(`Snapshot has trailing bytes`);return v}var rt=class{startedAt={magnet:-1,nectar:-1,molt:-1};config;constructor(e){this.config=e}set(e,t,n){return t!==this.startedAt[e]>=0&&(this.startedAt[e]=t?n:-1,t)}renew(e,t){this.startedAt[e]>=0&&(this.startedAt[e]=t)}clear(){this.startedAt.magnet=-1,this.startedAt.nectar=-1,this.startedAt.molt=-1}list(e){let t=[],n=(n,r)=>{let i=this.startedAt[n];i>=0&&t.push({kind:n,left:Math.max(0,Math.min(1,1-(e-i)/r))})};return n(`magnet`,this.config.magnetMs),n(`nectar`,this.config.nectarMs),this.startedAt.molt>=0&&t.push({kind:`molt`,left:null}),t}},it=class{output=null;context=null;volume=0;setVolume(e){this.volume=e*e,this.output&&this.context&&this.output.gain.setTargetAtTime(this.volume,this.context.currentTime,.2)}start(e,t,n){this.context=e,this.output=e.createGain(),this.output.gain.value=0,this.output.gain.setTargetAtTime(this.volume,e.currentTime,1.5),this.output.connect(t);let r=e.createBufferSource();r.buffer=n,r.loop=!0;let i=e.createBiquadFilter();i.type=`lowpass`,i.frequency.value=260;let a=e.createGain();a.gain.value=.05,this.modulate(e,a.gain,.07,.03),r.connect(i).connect(a).connect(this.output),r.start(),this.cricket(e,this.output,{pitch:4180,trill:23,rest:.53,pan:-.6}),this.cricket(e,this.output,{pitch:4620,trill:27,rest:.37,pan:.7}),this.cricket(e,this.output,{pitch:3710,trill:19,rest:.23,pan:.15})}modulate(e,t,n,r){let i=e.createOscillator();i.frequency.value=n;let a=e.createGain();a.gain.value=r,i.connect(a).connect(t),i.start()}cricket(e,t,n){let r=e.createOscillator();r.frequency.value=n.pitch;let i=e.createGain();i.gain.value=.5,this.modulate(e,i.gain,n.trill,.5);let a=e.createGain();a.gain.value=.003,this.modulate(e,a.gain,n.rest,.0045);let o=e.createStereoPanner();o.pan.value=n.pan,r.connect(i).connect(a).connect(o).connect(t),r.start()}},at=20,ot=40,st=700,ct=[0,2,4,7,9,12,14,16,19,21,24],lt=class{context=null;master=null;noise=null;hiss=null;hissing=!1;ambience=new it;level=0;voices=0;lastFood=0;streak=0;setVolume(e,t){this.level=t?0:e*e,this.master&&this.context&&this.master.gain.setTargetAtTime(this.level,this.context.currentTime,.02)}setAmbience(e){this.ambience.setVolume(e)}unlock(){if(typeof AudioContext<`u`){if(!this.context){let e=new AudioContext({latencyHint:`interactive`}),t=e.createDynamicsCompressor();this.master=e.createGain(),this.master.gain.value=this.level,this.master.connect(t).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e+=1)n[e]=Math.random()*2-1;this.context=e,this.startHiss(e,this.master,this.noise),this.ambience.start(e,this.master,this.noise)}this.context.state===`suspended`&&this.context.resume().catch(()=>void 0)}}suspend(){this.context?.state===`running`&&this.context.suspend().catch(()=>void 0)}resume(){this.context?.state===`suspended`&&this.context.resume().catch(()=>void 0)}startHiss(e,t,n){let r=e.createBufferSource();r.buffer=n,r.loop=!0;let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=3600,i.Q.value=.8,this.hiss=e.createGain(),this.hiss.gain.value=0,r.connect(i).connect(this.hiss).connect(t),r.start()}setBoosting(e){e!==this.hissing&&this.hiss&&this.context&&(this.hissing=e,this.hiss.gain.setTargetAtTime(e?.085:0,this.context.currentTime,.07),e&&this.whoosh({from:900,to:4200,duration:.26,gain:.16}))}play(e,t,n){let{context:r,master:i}=this;if(!r||!i||r.state!==`running`||this.level===0||this.voices>=at)return;let a=r.currentTime+(t.delay??0),o=r.createGain();o.gain.setValueAtTime(1e-4,a),o.gain.exponentialRampToValueAtTime(t.gain,a+.008),o.gain.exponentialRampToValueAtTime(1e-4,a+t.duration),n?e.connect(n).connect(o):e.connect(o),o.connect(i),this.voices+=1,e.onended=()=>{--this.voices,e.disconnect(),n?.disconnect(),o.disconnect()},e.start(a),e.stop(a+t.duration+.02)}tone(e){if(!this.context)return;let t=this.context.createOscillator();t.type=e.type;let n=this.context.currentTime+(e.delay??0);t.frequency.setValueAtTime(e.from,n),t.frequency.exponentialRampToValueAtTime(e.to,n+e.duration),this.play(t,e)}whoosh(e){if(!this.context||!this.noise)return;let t=this.context.createBufferSource();t.buffer=this.noise,t.loop=!0;let n=this.context.createBiquadFilter();n.type=`bandpass`,n.Q.value=1.1;let r=this.context.currentTime+(e.delay??0);n.frequency.setValueAtTime(e.from,r),n.frequency.exponentialRampToValueAtTime(e.to,r+e.duration),this.play(t,{...e,type:`sine`},n)}chime(e,t,n,r=.4){e.forEach((e,i)=>{let a=440*2**(e/12),o=i*t;this.tone({type:`triangle`,from:a,to:a,duration:r,gain:n,delay:o}),this.tone({type:`sine`,from:a*2,to:a*2,duration:r*.6,gain:n*.35,delay:o})})}food(e){let t=performance.now();if(t-this.lastFood<ot)return;this.streak=t-this.lastFood<st?Math.min(this.streak+1,21):0,this.lastFood=t;let n=ct.length-1,r=this.streak-n,i=392*2**(ct[r<=0?this.streak:n-Math.abs((r+4)%8-4)]/12)*(.995+Math.random()*.01);this.tone({type:`sine`,from:i,to:i*1.3,duration:.085,gain:.15}),this.tone({type:`triangle`,from:i*2,to:i*2,duration:e?.2:.045,gain:e?.1:.05})}loop(e){this.whoosh({from:400,to:3600,duration:.3,gain:.34}),this.tone({type:`sine`,from:130,to:420,duration:.24,gain:.4});let t=Math.min(9,2+Math.ceil(e/4));for(let e=0;e<t;e+=1){let t=523*2**(ct[e]/12);this.tone({type:`triangle`,from:t,to:t*1.02,duration:.26,gain:.14,delay:.2+e*.062})}}distantLoop(){this.whoosh({from:500,to:2200,duration:.24,gain:.08})}tangled(){this.tone({type:`sawtooth`,from:240,to:90,duration:.34,gain:.13}),this.whoosh({from:2400,to:300,duration:.3,gain:.2})}kill(){this.tone({type:`sine`,from:300,to:70,duration:.3,gain:.45}),this.chime([0,7,12],.075,.15,.34)}death(){this.tone({type:`triangle`,from:440,to:65,duration:.9,gain:.32}),this.tone({type:`sine`,from:220,to:45,duration:1.1,gain:.4,delay:.08}),this.whoosh({from:3800,to:200,duration:1,gain:.2})}powerUp(e){e===`magnet`?(this.tone({type:`sawtooth`,from:110,to:440,duration:.4,gain:.08}),this.chime([0,5,9],.07,.13)):e===`nectar`?this.chime([4,7,11,16],.06,.13):this.chime([12,7,14,19],.09,.11,.6)}molt(){this.whoosh({from:5200,to:700,duration:.6,gain:.26}),this.chime([7,12,19],.1,.13,.6)}goldSpawned(){this.chime([12,16,19,24],.11,.09,.9)}goldEaten(){this.chime([0,4,7,12,16,19],.055,.14,.5)}crowned(){this.chime([0,0,7,12],.12,.14,.5)}spawn(){this.tone({type:`sine`,from:180,to:480,duration:.26,gain:.22}),this.whoosh({from:700,to:2600,duration:.3,gain:.1})}record(){this.chime([0,4,7,12,11,12],.1,.12,.6)}click(){this.tone({type:`sine`,from:560,to:420,duration:.05,gain:.13})}},ut=new Set([`localhost`,`127.0.0.1`,`0.0.0.0`,`[::1]`]),dt=new Set([`http:`,`https:`,`ws:`,`wss:`]),ft=new Set([`https:`,`wss:`]);function pt(e){let t=e.toLowerCase().replace(/\.+$/,``);return ut.has(t)||t.endsWith(`.localhost`)}function mt(e){let t=e.DEV===!0,n=e.VITE_GAME_SERVER_URL?.trim()||(t?`http://localhost:2567`:``);if(!n)throw Error(`VITE_GAME_SERVER_URL is required in production, e.g. https://play.example.com`);if(!URL.canParse(n))throw Error(`VITE_GAME_SERVER_URL is not a valid URL: ${n}`);let r=new URL(n);if(!dt.has(r.protocol))throw Error(`VITE_GAME_SERVER_URL must use http(s) or ws(s), received ${r.protocol}`);if(!t&&e.VITE_ALLOW_INSECURE_SERVER!==`true`){if(!ft.has(r.protocol))throw Error(`VITE_GAME_SERVER_URL must use https:// or wss:// in production`);if(pt(r.hostname))throw Error(`VITE_GAME_SERVER_URL must not point to a local host in production`)}return{serverUrl:n.replace(/\/+$/,``)}}function E(e){return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}function D(e){return`#${e.toString(16).padStart(6,`0`)}`}function ht(...e){let t=e=>{let t=Math.max(...e);return t+(t-Math.min(...e))*.9};return e.reduce((e,n)=>t(n)>t(e)?n:e)}var gt=C.map(e=>{let t=E(e.base),n=E(e.accent);return{skin:e,base:t,accent:n,detail:E(e.detail),glow:ht(t,n)}});function O(e){return gt[e]??gt[0]}var _t=[0xff4f6d,0xff9138,0xffdc4e,0xb4ee52,5235624,6472959,0xb287ff,0xff74d2].map(E);function vt(e,t){return e===b.Berry||e===b.Fruit?_t[t%_t.length]:O(t).glow}var yt={[b.Berry]:7.5,[b.Fruit]:12.5,[b.Remains]:10.5,[b.Dropping]:6.5};function bt(e){return yt[e]}var xt=E(0xffc65c),St=E(0xf6ecd0),Ct=E(0xff5a48),wt=class{data;count=0;dirtyFrom=0;dirtyTo=-1;capacity;slotOf;indices;tints;constructor(e){this.capacity=e,this.data=new Float32Array(e*8),this.slotOf=new Int32Array(e).fill(-1),this.indices=new Int32Array(e),this.tints=new Uint8Array(e)}add(e,t,n,r,i,a){if(e>=this.slotOf.length)return;let o=this.slotOf[e];o<0&&(o=this.count,this.count+=1,this.slotOf[e]=o,this.indices[o]=e);let{data:s}=this,c=o*8,l=vt(r,i);s[c]=t,s[c+1]=n,s[c+2]=bt(r),s[c+3]=a,s[c+4]=l[0],s[c+5]=l[1],s[c+6]=l[2],s[c+7]=r,this.tints[o]=i,this.touch(o)}remove(e,t){let n=this.slotOf[e]??-1;if(n<0)return!1;let{data:r}=this,i=n*8;for(let e=0;e<8;e+=1)t[e]=r[i+e];--this.count,this.slotOf[e]=-1;let a=this.count;return n!==a&&(r.copyWithin(i,a*8,(a+1)*8),this.indices[n]=this.indices[a],this.tints[n]=this.tints[a],this.slotOf[this.indices[n]]=n,this.touch(n)),!0}indexAt(e){return this.indices[e]}clear(){this.count=0,this.slotOf.fill(-1),this.markClean()}touch(e){this.dirtyFrom>this.dirtyTo?(this.dirtyFrom=e,this.dirtyTo=e):(this.dirtyFrom=Math.min(this.dirtyFrom,e),this.dirtyTo=Math.max(this.dirtyTo,e))}touchAll(){this.dirtyFrom=0,this.dirtyTo=this.count-1}markClean(){this.dirtyFrom=0,this.dirtyTo=-1}},k={Glow:0,Petal:1,Ring:2,Spark:3,Field:4,Drop:5},Tt=900,Et=512,A=8,Dt=class{data=new Float32Array(Tt*10);count=0;flightData=new Float32Array(Et*8);flightCount=0;density=1;live=0;motion=new Float32Array(Tt*A);flights=[];emit(e){if(this.live>=840)return;let t=this.live*10,n=this.live*A;this.live+=1;let{data:r,motion:i}=this;r[t]=e.x,r[t+1]=e.y,r[t+2]=e.size,r[t+3]=Math.random()*Math.PI*2,r[t+4]=e.color[0],r[t+5]=e.color[1],r[t+6]=e.color[2],r[t+7]=e.alpha,r[t+8]=e.shape,r[t+9]=0,i[n]=e.vx,i[n+1]=e.vy,i[n+2]=0,i[n+3]=e.life,i[n+4]=e.size,i[n+5]=e.grow,i[n+6]=e.alpha,i[n+7]=e.drag}draw(e,t,n,r,i,a){if(this.count>=Tt)return;let o=this.count*10;this.count+=1;let{data:s}=this;s[o]=e,s[o+1]=t,s[o+2]=n,s[o+3]=0,s[o+4]=r[0],s[o+5]=r[1],s[o+6]=r[2],s[o+7]=i,s[o+8]=a,s[o+9]=0}burst(e,t,n,r,i,a){let o=Math.ceil(i*this.density);for(let i=0;i<o;i+=1){let i=Math.random()*Math.PI*2,o=n*(.6+Math.random()*2.2);this.emit({x:e+Math.cos(i)*n*.3,y:t+Math.sin(i)*n*.3,vx:Math.cos(i)*o,vy:Math.sin(i)*o,size:n*(.16+Math.random()*.22),grow:.3,life:.5+Math.random()*.6,color:r,alpha:.95,shape:a,drag:2.6})}}ring(e,t,n,r,i=.5){this.emit({x:e,y:t,vx:0,vy:0,size:n,grow:2.4,life:i,color:r,alpha:.8,shape:k.Ring,drag:0})}suck(e,t,n,r,i){this.flights.length>=Et||(this.flightData.set(e,this.flights.length*8),this.flights.push({eater:t,fromX:e[0],fromY:e[1],centerX:n,centerY:r,looped:i,bend:(Math.random()-.5)*1.1,t:0,duration:i?.62+Math.random()*.34:.17}))}update(e){this.updateParticles(e),this.updateFlights(e)}updateParticles(e){let{data:t,motion:n}=this,r=0;for(;r<this.live;){let i=r*10,a=r*A,o=n[a+2]+e,s=n[a+3];if(o>=s){--this.live;let e=this.live*10,r=this.live*A;t.copyWithin(i,e,e+10),n.copyWithin(a,r,r+A);continue}n[a+2]=o;let c=o/s,l=Math.exp(-n[a+7]*e);n[a]=n[a]*l,n[a+1]=n[a+1]*l,t[i]=t[i]+n[a]*e,t[i+1]=t[i+1]+n[a+1]*e,t[i+2]=n[a+4]*(1+(n[a+5]-1)*c),t[i+3]=t[i+3]+e*1.4,t[i+7]=n[a+6]*(1-c*c),t[i+9]=c,r+=1}this.count=this.live}updateFlights(e){let{flights:t,flightData:n}=this,r=0;for(let i=0;i<t.length;i+=1){let a=t[i];a.t+=e/a.duration;let{eater:o,t:s}=a,c=i*8;if(s>=1){let e=n[c+7];o.swallow(e===b.Fruit||e===b.Remains?1:.6);continue}let l=o.x+Math.cos(o.angle)*o.r,u=o.y+Math.sin(o.angle)*o.r,d=r*8;if(r!==i&&n.copyWithin(d,c,c+8),a.looped){let e=5.2*s*s,t=(1-s)*(1-s*.5),r=Math.cos(e)*t,i=Math.sin(e)*t,o=a.fromX-a.centerX,c=a.fromY-a.centerY,f=s*s*s;n[d]=a.centerX+(l-a.centerX)*f+o*r-c*i,n[d+1]=a.centerY+(u-a.centerY)*f+o*i+c*r}else{let e=s*s*(2-s),t=l-a.fromX,r=u-a.fromY,i=Math.sin(s*Math.PI)*a.bend*.5;n[d]=a.fromX+t*e-r*i,n[d+1]=a.fromY+r*e+t*i}n[d+3]=-1-s,t[r]=a,r+=1}t.length=r,this.flightCount=r}},Ot=520,kt=1.18,At=.24;function jt(e,t,n,r){let{halfWidth:i,halfHeight:a}=Ne(n,r),o=Math.max(e,t),s=Math.min(e,t),c=s<Ot?kt:1;return Math.max(o/(i*2),s/(a*2))*c}function j(e,t){return 1-Math.exp(-e*t)}var Mt=class{x=0;y=0;zoom=1;width=1;height=1;leadX=0;leadY=0;baseZoom=1;kickLeft=0;resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t)}jumpTo(e,t,n,r){this.leadX=0,this.leadY=0,this.kickLeft=0,this.x=e,this.y=t,this.zoom=jt(this.width,this.height,n,r),this.baseZoom=this.zoom}kick(e){this.kickLeft=Math.max(this.kickLeft,e)}follow(e,t,n,r,i,a,o){let s=jt(this.width,this.height,i,a);this.baseZoom*=(s/this.baseZoom)**+j(2.2,o),this.kickLeft*=Math.exp(-7*o),this.zoom=Math.max(this.baseZoom,s*.98)*(1+this.kickLeft);let c=Math.hypot(this.width,this.height)/2/this.zoom,l=Math.max(0,Pe(i,a)-c-40),u=n*At,d=r*At,f=Math.hypot(u,d);f>l&&(u*=l/f,d*=l/f);let p=j(2.6,o);this.leadX+=(u-this.leadX)*p,this.leadY+=(d-this.leadY)*p,this.x=e+this.leadX,this.y=t+this.leadY}screenToWorldX(e){return this.x+(e-this.width/2)/this.zoom}screenToWorldY(e){return this.y+(e-this.height/2)/this.zoom}worldToScreen(e,t){return{x:(e-this.x)*this.zoom+this.width/2,y:(t-this.y)*this.zoom+this.height/2}}},Nt=22,Pt=[.72,.95,.45];function M(e){let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)}function Ft(e,t,n){let r=t.width/t.zoom+160,i=t.height/t.zoom+160,a=Math.round(Nt*e.density);for(let o=0;o<a;o+=1){let a=n*(5+M(o+7)*9),s=M(o)*4e3+Math.sin(n*.5+o*2.1)*46+a,c=M(o+50)*4e3+Math.cos(n*.41+o*1.3)*40,l=s-t.x*1.12,u=c-t.y*1.12,d=t.x+l-Math.floor(l/r+.5)*r,f=t.y+u-Math.floor(u/i+.5)*i,p=Math.max(0,Math.sin(n*(.7+M(o+3)*.8)+o*1.7)),m=.12+p*p*.5;e.draw(d,f,9+M(o+9)*7,o%3?xt:Pt,m,k.Glow)}}var It=class e{capacity;first=1;tip=0;confirmed=0;mask;xs;ys;constructor(e){this.capacity=2**Math.ceil(Math.log2(Math.max(16,e))),this.mask=this.capacity-1,this.xs=new Float32Array(this.capacity),this.ys=new Float32Array(this.capacity)}static forConfig(t){return new e(t.maxLength/t.pointSpacing+160)}x(e){return this.xs[e&this.mask]}y(e){return this.ys[e&this.mask]}set(e,t,n){this.xs[e&this.mask]=t,this.ys[e&this.mask]=n}apply(e,t,n){let r=e.length/2,i=t-r+1;(n||i>this.confirmed+1||t<this.confirmed)&&(this.first=i);for(let t=0;t<r;t+=1)this.set(i+t,e[t*2],e[t*2+1]);this.confirmed=t,this.tip=t,this.forget()}dropTentative(){this.tip=this.confirmed}lay(e,t){this.tip+=1,this.set(this.tip,e,t),this.forget()}forget(){this.first=Math.max(this.first,this.tip-this.capacity+1)}copyFrom(e){this.xs.set(e.xs),this.ys.set(e.ys),this.first=e.first,this.tip=e.tip,this.confirmed=e.confirmed}},Lt=200,Rt=4,zt=class{x;y;d;count=0;constructor(e){this.x=new Float32Array(e),this.y=new Float32Array(e),this.d=new Float32Array(e)}push(e,t,n){this.count>=this.x.length||(this.x[this.count]=e,this.y[this.count]=t,this.d[this.count]=n,this.count+=1)}build(e,t){let{body:n}=e;this.count=0,this.push(e.x,e.y,0);for(let r=Math.min(n.tip,Math.floor((e.pathArc-Rt)/t));r>=n.first;--r){let i=e.arc-r*t;if(i<Rt)continue;let a=Math.max(0,1-i/Lt)**2,o=n.x(r)+e.offsetX*a,s=n.y(r)+e.offsetY*a;if(i>=e.length){let t=this.count-1,n=i-this.d[t],r=n>0?(e.length-this.d[t])/n:0;this.push(this.x[t]+(o-this.x[t])*r,this.y[t]+(s-this.y[t])*r,e.length);return}this.push(o,s,i)}}};function Bt(e,t,n,r,i){i.visible=!1;let a=e.x[0],o=e.y[0],s=Math.cos(t),c=Math.sin(t),l=Math.sqrt(4*Math.PI*r)*.9,u=-1,d=n;for(let t=1;t<e.count;t+=1){if(e.d[t]<l)continue;let n=e.x[t]-a,r=e.y[t]-o,i=Math.hypot(n,r);i>=d||n*s+r*c<i*.15||(u=t,d=i)}if(u<0)return;let f=[];for(let t=0;t<=u;t+=1)f.push(e.x[t],e.y[t]);Fe(f)<r||(i.visible=!0,i.x=e.x[u],i.y=e.y[u],i.closeness=1-d/n)}var Vt=80,N=16,Ht=40,Ut=400,Wt=1e3,Gt=100,Kt=class{tickMs;delayMs;offsets=new Float64Array(Ht);count=0;offset=0;lastNow=0;lastTick=0;lateSince=-1;lastRender=-1/0;constructor(e,t){this.tickMs=1e3/e,this.delayMs=t}get shownTick(){let e=this.timeOf(this.lastTick)+Vt;return this.lastRender===-1/0?this.lastTick:Math.min(this.lastRender,e)/this.tickMs}timeOf(e){return e*this.tickMs}onSnapshot(e,t){let n=t-this.timeOf(e),r=n-this.offset>Ut;r?this.lateSince<0&&(this.lateSince=t):this.lateSince=-1;let i=this.count===0||e<this.lastTick||this.offset-n>Gt||r&&t-this.lateSince>Wt;this.lastTick=e,i&&(this.lateSince=-1,this.count=0,this.offset=n,this.lastRender=-1/0,this.lastNow=t),this.offsets[this.count%Ht]=n,this.count+=1}renderTime(e){let t=Math.min(this.count,Ht),n=1/0;for(let e=0;e<t;e+=1)n=Math.min(n,this.offsets[e]);if(t>0){let t=Math.max(0,e-this.lastNow)*.05;this.offset+=Math.max(-t,Math.min(t,n-this.offset))}return this.lastNow=e,this.lastRender=Math.max(this.lastRender,e-this.offset-this.delayMs),this.lastRender}},qt=5,Jt=class{times=new Float64Array(N);values=new Float64Array(80);count=0;get startTime(){return this.times[Math.max(0,this.count-N)%N]}reset(){this.count=0}push(e,t){let n=(this.count-1)%N;if(this.count>0&&e<=this.times[n])return;let r=this.count%N;this.times[r]=e;let i=r*qt;this.values[i]=t.x,this.values[i+1]=t.y,this.values[i+2]=t.angle,this.values[i+3]=t.mass,this.values[i+4]=t.arc,this.count+=1}sample(e,t){if(this.count===0)return;let n=this.count-1,r=Math.max(0,this.count-N),i=n;for(;i>r&&this.times[i%N]>e;)--i;let a=i,o=Math.min(n,i+1),s=e;i===n&&n>r&&(a=n-1,o=n,s=Math.min(e,this.times[n%N]+Vt)),a%=N,o%=N;let c=this.times[o]-this.times[a],l=c>0?Math.max(0,(s-this.times[a])/c):0,u=this.values,d=a*qt,f=o*qt;t.x=u[d]+(u[f]-u[d])*l,t.y=u[d+1]+(u[f+1]-u[d+1])*l,t.angle=w(u[d+2]+w(u[f+2]-u[d+2])*l),t.mass=u[d+3]+(u[f+3]-u[d+3])*Math.min(1,l),t.arc=u[d+4]+(u[f+4]-u[d+4])*l}},Yt=620,Xt=.25,Zt=1.1,Qt=5,P={Living:0,Fading:1,Dying:2,Shed:3},$t=class e{id;own;body;track=new Jt;skin=0;name=``;flags=0;isLeader=!1;x=0;y=0;angle=0;arc=0;pathArc=0;length=0;offsetX=0;offsetY=0;mass;r=0;look=0;boost=0;shield=0;tangle=0;magnet=0;nectar=0;molt=0;fright=0;danger=0;alpha=0;blink=0;tongue=0;fate=P.Living;fateSec=0;dissolved=0;bulgeAt=new Float32Array(6).fill(-1);bulgeSize=new Float32Array(6);nextBulge=0;shown=!1;endsAt=0;endsBy=P.Fading;config;clock=Math.random()*10;lastAngle=0;turn=0;constructor(e,t,n,r){this.id=e,this.own=t,this.mass=n,this.config=r,this.body=It.forConfig(r)}has(e){return(this.flags&e)!==0}swallow(e){let t=this.nextBulge;this.nextBulge=(t+1)%6,this.bulgeAt[t]=0,this.bulgeSize[t]=e}animate(e,t,n){this.mass+=(t-this.mass)*j(9,e),this.r=ke(this.mass,this.config),this.length=Math.min(Ae(this.mass,this.config),Math.max(this.r,this.arc)),this.clock+=e;let r=j(12,e),i=j(5,e),a=(e,t,n)=>e+(+!!this.has(t)-e)*n;if(this.boost=a(this.boost,T.Boosting,r),this.shield=a(this.shield,T.Protected,i),this.tangle=a(this.tangle,T.Tangled,r),this.magnet=a(this.magnet,T.Magnet,i),this.nectar=a(this.nectar,T.Nectar,i),this.molt=a(this.molt,T.Molt,i),this.fright+=(Math.max(this.danger,this.boost*.45)-this.fright)*r,e>0){let t=w(this.angle-this.lastAngle)/e;this.turn+=(Math.max(-1.1,Math.min(1.1,t*.3))-this.turn)*j(8,e)}this.lastAngle=this.angle,this.look=n??this.angle+this.turn;let o=(this.clock+this.id*.37)%3.7;this.blink=o<.15?Math.sin(o/.15*Math.PI):0;let s=(this.clock*.9+this.id*.61)%2.6;this.tongue=s<.55?Math.sin(s/.55*Math.PI):0;for(let t=0;t<6;t+=1)this.bulgeAt[t]<0||(this.bulgeAt[t]=this.bulgeAt[t]+(Yt+this.length*.4)*e,this.bulgeAt[t]>this.length&&(this.bulgeAt[t]=-1));this.fate===P.Living&&(this.alpha+=(1-this.alpha)*j(14,e))}end(e){this.fate=e,this.fateSec=0,this.boost=0,this.bulgeAt.fill(-1)}decay(e){this.fateSec+=e;let t=this.fateSec;switch(this.fate){case P.Living:return!0;case P.Fading:return this.alpha=Math.max(0,1-t/Xt),t<Xt;case P.Dying:{let e=t/Zt;return this.dissolved=(this.length+this.r*7)*e,e<1}case P.Shed:return this.alpha=Math.max(0,1-t/Qt),t<Qt}}remains(t){let n=new e(this.id,!1,this.mass,this.config);return n.body.copyFrom(this.body),n.skin=this.skin,n.x=this.x,n.y=this.y,n.angle=this.angle,n.look=this.angle,n.arc=this.arc,n.pathArc=this.pathArc,n.offsetX=this.offsetX,n.offsetY=this.offsetY,n.length=this.length,n.r=this.r,n.alpha=this.alpha,n.shown=!0,n.end(t),n}restart(){this.track.reset(),this.shown=!1,this.offsetX=0,this.offsetY=0,this.bulgeAt.fill(-1)}},F=Oe,en=250,tn=118,nn=165,rn=175,an=7,I=170,on=2.4,sn=1500,cn=400,ln=[{mass:420,skin:5},{mass:130,skin:8},{mass:60,skin:2},{mass:240,skin:1},{mass:34,skin:6},{mass:90,skin:11},{mass:18,skin:0}],un=class{arenaRadius=2e4;pointSpacing=F.pointSpacing;magnetReach=F.magnetReach;snakes=[];food=new wt(I);items=[];loops=[];effects=new Dt;loopHint={visible:!1,x:0,y:0,closeness:0};edgeDanger=0;hero;guests=[];removed=new Float32Array(8);foodX=new Float32Array(I);foodY=new Float32Array(I);regrowIn=new Float32Array(I);phase=0;sinceLoop=3;time=0;constructor(){for(let{mass:e,skin:t}of ln){let n=Math.random()*Math.PI*2,r=500+Math.random()*500,i={x:Math.cos(n)*r,y:Math.sin(n)*r,angle:n+Math.PI/2,speed:120},a={snake:this.addSnake(e,t),head:i,heading:i.angle,turnIn:1};this.guests.push(a)}this.hero=this.addSnake(rn,0);for(let e=0;e<I;e+=1)this.plant(e,0);for(let e=0;e<900;e+=1)this.move(1/60,!1)}addSnake(e,t){let n=new $t(this.snakes.length+1,!1,e,F);return n.skin=t,n.shown=!0,n.alpha=1,this.snakes.push(n),n}setSkin(e){if(this.hero.skin===e)return;this.hero.skin=e;let{glow:t}=O(e);this.effects.burst(this.hero.x,this.hero.y,26,t,16,k.Petal)}plant(e,t){if(e<34){let t=e%2?1:-1,n=Math.random()*Math.PI*2,r=Math.sqrt(Math.random());this.foodX[e]=t*(en*.6+Math.cos(n)*r*66),this.foodY[e]=Math.sin(n)*r*52}else{let t=Math.random()*Math.PI*2,n=330+Math.random()*sn*.8;this.foodX[e]=Math.cos(t)*n,this.foodY[e]=Math.sin(t)*n}this.regrowIn[e]=0;let n=e%9==0?b.Fruit:b.Berry;this.food.add(e,this.foodX[e],this.foodY[e],n,e*5%8,t)}place(e,t,n,r){let{body:i}=e,a=Math.hypot(t-e.x,n-e.y),o=e.arc;if(a>60)e.x=t,e.y=n;else{e.arc+=a;for(let r=(i.tip+1)*F.pointSpacing;r<=e.arc;){let s=a>0?Math.max(0,(r-o)/a):0;i.lay(e.x+(t-e.x)*s,e.y+(n-e.y)*s),r+=F.pointSpacing}e.pathArc=e.arc,e.x=t,e.y=n,e.angle=r}}move(e,t){this.moveHero(e,t);for(let t of this.guests){let{head:n,snake:r}=t;t.turnIn-=e;let i=Math.hypot(n.x,n.y),a=Math.atan2(n.y,n.x);i>sn?t.heading=a+Math.PI:i<cn?t.heading=a:t.turnIn<=0&&(t.heading+=(Math.random()-.5)*2.6,t.turnIn=.8+Math.random()*1.6),Ye(n,{angle:dn(t.heading),boost:!1},r.mass,e,F),this.place(r,n.x,n.y,n.angle),r.animate(e,r.mass,null)}}moveHero(e,t){let{hero:n}=this,r=this.phase,i=en*Math.cos(r),a=236*Math.cos(r*2);this.phase+=nn*e/Math.hypot(i,a);let o=en*Math.sin(this.phase),s=tn*Math.sin(this.phase*2);this.place(n,o,s,Math.atan2(a,i)),n.animate(e,rn,null),this.sinceLoop+=e;let c=Math.floor(this.phase/Math.PI)>Math.floor(r/Math.PI);t&&c&&this.sinceLoop>an&&this.closeLoop()}closeLoop(){let{hero:e}=this,{body:t}=e;this.sinceLoop=0;let n=[];for(let e=t.tip;e>=t.first;--e){let r=t.x(e);if(n.length>20&&Math.abs(r)<8&&Math.abs(t.y(e))<12)break;n.push(r,t.y(e))}let r=Math.sign(n[Math.floor(n.length/4)*2]),i=r*en*.6;this.loops.push({points:n,centerX:i,centerY:0,skin:e.skin,t:0});for(let t=0;t<34;t+=1)this.regrowIn[t]>0||Math.sign(this.foodX[t])!==r||this.food.remove(t,this.removed)&&(this.effects.suck(this.removed,e,i,0,!0),this.regrowIn[t]=on+Math.random())}eat(e){for(let t=0;t<I;t+=1)if(this.regrowIn[t]>0)this.regrowIn[t]=this.regrowIn[t]-e,this.regrowIn[t]<=0&&this.plant(t,this.time);else for(let e of this.snakes){let n=Me(e.mass,F)*.8;if(!(Math.abs(this.foodX[t]-e.x)>n)&&!(Math.hypot(this.foodX[t]-e.x,this.foodY[t]-e.y)>n)){this.food.remove(t,this.removed)&&(this.effects.suck(this.removed,e,0,0,!1),this.regrowIn[t]=on*2);break}}}update(e,t,n,r,i){this.time=n/1e3,this.effects.density=i?.3:1,this.move(i?r*.45:r,!i),this.eat(r);for(let e=this.loops.length-1;e>=0;--e)this.loops[e].t+=r,this.loops[e].t>=1&&this.loops.splice(e,1);this.effects.update(r),e.zoom=Math.max(.45,Math.min(1.5,t.width/590,t.height/346)),e.x=(e.width/2-t.centerX)/e.zoom,e.y=(e.height/2-t.centerY)/e.zoom,Ft(this.effects,e,this.time)}};function dn(e){return Math.atan2(Math.sin(e),Math.cos(e))}function fn(e,t,n){return C.map((r,i)=>{let a=new $t(1,!1,F.startMass,F),o=i%e*t,s=Math.floor(i/e)*n,c=[],l=0,u=null;for(let e=0;e<=400;e+=1){let r=e/400,i=o+t*(.07+r*.72),d=s+n*(.52+Math.sin(r*Math.PI*2.1+.5)*.24*(.6+r*.4));for(u&&(l+=Math.hypot(i-u.x,d-u.y)),u={x:i,y:d};l>=(c.length/2+1)*F.pointSpacing;)c.push(i,d);a.x=i,a.y=d}return a.body.apply(c,c.length/2,!0),a.skin=i,a.shown=!0,a.alpha=1,a.r=19,a.arc=l,a.pathArc=l,a.length=l,a.angle=.42,a.look=.42,a})}var pn=class{tiltX=0;tiltY=0;pointerId=null;originX=0;originY=0;surface;base;knob;isEnabled;radius=56;constructor(e,t,n){this.surface=e,this.base=t,this.knob=t.firstElementChild,this.isEnabled=n,e.addEventListener(`pointerdown`,this.onDown),e.addEventListener(`pointermove`,this.onMove),e.addEventListener(`pointerup`,this.onUp),e.addEventListener(`pointercancel`,this.onUp),e.addEventListener(`lostpointercapture`,this.onUp)}get pointer(){return this.pointerId}get active(){return this.pointerId!==null}onDown=e=>{e.pointerType!==`mouse`&&this.pointerId===null&&this.isEnabled()&&(this.pointerId=e.pointerId,this.surface.setPointerCapture(e.pointerId),this.originX=e.clientX,this.originY=e.clientY,this.base.dataset.active=`true`,this.place(e.clientX,e.clientY))};onMove=e=>{e.pointerId===this.pointerId&&this.place(e.clientX,e.clientY)};onUp=e=>{e.pointerId===this.pointerId&&this.release()};place(e,t){let n=e-this.originX,r=t-this.originY,i=Math.hypot(n,r);if(i>this.radius){let e=1-this.radius/i;this.originX+=n*e,this.originY+=r*e,n-=n*e,r-=r*e}this.tiltX=n/this.radius,this.tiltY=r/this.radius,this.base.style.transform=`translate(${this.originX}px, ${this.originY}px)`,this.knob.style.transform=`translate(${n}px, ${r}px)`}release(){this.pointerId=null,this.tiltX=0,this.tiltY=0,this.base.dataset.active=`false`,this.base.style.transform=``,this.knob.style.transform=``}},mn=10,hn=.16;function gn(e,t,n,r){let i=n-e,a=r-t;return Math.hypot(i,a)<mn?null:Math.atan2(a,i)}function _n(e,t){return Math.hypot(e,t)<hn?null:Math.atan2(t,e)}var vn={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};function yn(e){return e in vn}function bn(e){let t=0,n=0;for(let r of e){let e=vn[r];e&&(t+=e[0],n+=e[1])}return t=Math.sign(t),n=Math.sign(n),t===0&&n===0?null:Math.atan2(n,t)}var xn=new Set([`Space`,`ShiftLeft`,`ShiftRight`]);function Sn(e){return e instanceof HTMLElement&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName))}var Cn=class{override=null;handlers;joystick;boostButton;heldKeys=new Set;boosters=new Set;pointerX=0;pointerY=0;hasPointer=!1;source=`pointer`;heading=null;constructor(e,t){this.handlers=t,this.boostButton=e.boostButton,this.joystick=new pn(e.surface,e.joystick,()=>t.isPlaying()),this.setMode(window.matchMedia(`(pointer: coarse)`).matches?`touch`:`mouse`),window.addEventListener(`pointermove`,this.onPointer,{passive:!0}),window.addEventListener(`pointerdown`,this.onPointer,{passive:!0}),window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`blur`,()=>this.releaseAll()),window.addEventListener(`contextmenu`,e=>{Sn(e.target)||e.preventDefault()}),document.addEventListener(`gesturestart`,e=>e.preventDefault()),e.surface.addEventListener(`pointerdown`,e=>{e.button===0&&e.pointerId!==this.joystick.pointer&&this.press(e)}),e.boostButton.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.button===0&&this.press(e)});for(let e of[`pointerup`,`pointercancel`])window.addEventListener(e,e=>this.release(`pointer${e.pointerId}`));e.boostButton.addEventListener(`click`,e=>{e.detail===0&&t.isPlaying()&&(this.boosters.add(`click`),setTimeout(()=>this.release(`click`),700))})}press(e){this.handlers.isPlaying()&&(this.boosters.add(`pointer${e.pointerId}`),this.showBoost())}release(e){this.boosters.delete(e)&&this.showBoost()}showBoost(){this.boostButton.dataset.pressed=String(this.boosters.size>0)}setMode(e){document.body.dataset.input=e}onPointer=e=>{let t=e.pointerType===`mouse`?`mouse`:`touch`;document.body.dataset.input!==t&&this.setMode(t),t===`mouse`&&(this.pointerX=e.clientX,this.pointerY=e.clientY,this.hasPointer=!0,this.source=`pointer`)};onKeyDown=e=>{e.ctrlKey||e.metaKey||e.altKey||!Sn(e.target)&&this.handlers.isPlaying()&&(xn.has(e.code)?(e.preventDefault(),this.boosters.add(e.code),this.showBoost()):yn(e.code)?(e.preventDefault(),this.heldKeys.add(e.code),this.source=`keys`):e.code===`Escape`&&(e.preventDefault(),this.handlers.pause()))};onKeyUp=e=>{this.heldKeys.delete(e.code),this.release(e.code)};releaseAll(){this.heldKeys.clear(),this.boosters.clear(),this.joystick.release(),this.showBoost()}forgetHeading(){this.heading=null}sample(e,t,n){if(this.override){n.angle=this.override.angle,n.boost=this.override.boost;return}if(!this.handlers.isPlaying()){(this.boosters.size>0||this.joystick.active)&&this.releaseAll(),n.angle=this.heading??t.angle,n.boost=!1;return}let r=null;this.joystick.active?r=_n(this.joystick.tiltX,this.joystick.tiltY):this.source===`keys`?r=bn(this.heldKeys):this.hasPointer&&document.body.dataset.input===`mouse`&&(r=gn((t.x-e.x)*e.zoom+e.width/2,(t.y-e.y)*e.zoom+e.height/2,this.pointerX,this.pointerY)),this.heading=r??this.heading,n.angle=this.heading??t.angle,n.boost=this.boosters.size>0}};function wn(e,t){let n=e.filter(e=>e.alive).sort((e,t)=>t.mass-e.mass||e.pid-t.pid),r=n.findIndex(e=>e.pid===t),i=(e,n)=>({rank:n+1,playerId:e.pid,name:e.name,skin:e.skin,mass:Math.floor(e.mass),isBot:e.bot,isOwn:e.pid===t}),a=n.slice(0,8).map(i);return r>=8&&a.push(i(n[r],r)),{rows:a,ownRank:r+1,playerCount:n.length}}var Tn=class{looks=new Map;players=[];update(e){if(this.players=[],e.players?.forEach(e=>{this.players.push(e);let t=this.looks.get(e.pid);t?(t.name=e.name,t.skin=e.skin):this.looks.set(e.pid,{name:e.name,skin:e.skin})}),this.looks.size>this.players.length+64){let e=new Set(this.players.map(e=>e.pid));for(let t of this.looks.keys())e.has(t)||this.looks.delete(t)}}find(e){return this.players.find(t=>t.pid===e)}look(e){return this.looks.get(e)}},En=e=>{let t,n=new Set,r=(e,r)=>{let i=typeof e==`function`?e(t):e;if(!Object.is(i,t)){let e=t;t=r??(typeof i!=`object`||!i)?i:Object.assign({},t,i),n.forEach(n=>n(t,e))}},i=()=>t,a={setState:r,getState:i,getInitialState:()=>o,subscribe:e=>(n.add(e),()=>n.delete(e))},o=t=e(r,i,a);return a},Dn=(e=>e?En(e):En),On={phase:`menu`,status:`idle`,error:null,rttMs:null,resuming:!1},L=Dn(()=>On),kn=class extends Error{name=`TimeoutError`},An={title:`Can’t reach the game server`,detail:`Check your internet connection, then try again.`};function jn(e){let t=e instanceof c?e.code:void 0,n=typeof t==`number`&&t>=502&&t<=504;if(e instanceof kn||n)return{title:`The server is not answering`,detail:`It may be starting up. Try again.`};let r=e instanceof Error?e.message:``;return/full|locked|no rooms|maxclients|already/i.test(r)?{title:`The arena is full`,detail:`Wait a few seconds, then try again.`}:typeof t==`number`?{title:`The server refused the connection`,detail:`Try again in a moment.`}:An}function Mn(e){switch(e){case d.CONSENTED:return null;case Ce.RateLimited:return{title:`You were disconnected`,detail:`The server received too many actions at once. Play again to rejoin.`};case Re:return{title:`You were away for a while`,detail:`Your place went to another player. Play again to rejoin.`};case Ce.InvalidInput:return{title:`You were disconnected`,detail:`The server could not read your input. Reload the page, then play again.`};case d.SERVER_SHUTDOWN:return{title:`The server is restarting`,detail:`Try again in a few seconds.`};case d.FAILED_TO_RECONNECT:case d.ABNORMAL_CLOSURE:return{title:`The connection was lost`,detail:`Your snake could not be recovered. Play again to start fresh.`};default:return{title:`The game ended unexpectedly`,detail:`Play again to rejoin the arena.`}}}var Nn=`schlange.resume`,R={read(){try{return sessionStorage.getItem(Nn)}catch{return null}},write(e){try{sessionStorage.setItem(Nn,e)}catch{}},clear(){try{sessionStorage.removeItem(Nn)}catch{}}},Pn=2e3,Fn=class{room;handlers;pingTimer;online=!0;welcomed=!1;ended=!1;constructor(e,t){this.room=e,this.handlers=t;let{reconnection:n}=e;n.minUptime=0,n.delay=150,n.minDelay=300,n.maxDelay=2e3,n.maxRetries=20,e.onMessage(Le.Welcome,e=>{let n=Be.safeParse(e);n.success&&!this.ended&&(this.welcomed=!0,t.onWelcome(n.data))}),e.onMessage(Le.Snapshot,e=>{this.ended||t.onSnapshot(e)}),e.onMessage(Le.Death,e=>{let n=Ve.safeParse(e);n.success&&!this.ended&&t.onDeath(n.data)}),e.onMessage(Le.News,e=>{let n=He.safeParse(e);n.success&&!this.ended&&t.onNews(n.data)}),e.onStateChange(e=>{this.ended||t.onState(e)}),e.onError(()=>void 0),e.onDrop(()=>{this.online=!1,this.welcomed=!1,this.ended||t.onDrop()}),e.onReconnect(()=>{queueMicrotask(()=>{this.ended||(this.online=!0,R.write(e.reconnectionToken),e.send(Ie.Ready,{}))})}),e.onLeave(n=>{let r=!this.ended;this.stop(),e.removeAllListeners(),r&&t.onEnd(n)}),R.write(e.reconnectionToken),e.send(Ie.Ready,{}),this.pingTimer=setInterval(()=>void this.ping(),Pn),this.ping()}send(e,t){this.online&&this.welcomed&&!this.ended&&this.room.send(e,t)}sendInput(e,t,n,r){this.send(Ie.Input,{seq:e,angle:t,boost:n,viewTick:r})}respawn(e){this.send(Ie.Respawn,{skin:e})}leave(){this.ended||(this.stop(),this.room.leave(!0).catch(()=>void 0))}stop(){this.ended||(this.ended=!0,clearInterval(this.pingTimer),R.clear())}async ping(){if(!this.online||this.ended)return;let e=performance.now();try{await this.room.request(Se.Ping,{clientTime:Date.now()},{timeout:5e3}),this.ended||this.handlers.onRtt(performance.now()-e)}catch{}}},In=12e3,Ln=3,Rn=350;async function zn(e){let t,n=!1;e.then(e=>{n&&e.leave(!0)},()=>void 0);let r=new Promise((e,r)=>{t=setTimeout(()=>{n=!0,r(new kn(`Join timed out`))},In)});try{return await Promise.race([e,r])}finally{clearTimeout(t)}}var Bn=class{client;constructor(e){this.client=new p(e)}join(e,t){return zn(this.client.joinOrCreate(Ee,{name:e,skin:t}))}async resume(e){for(let t=0;t<Ln;t+=1){t>0&&await new Promise(e=>setTimeout(e,Rn));try{return await zn(this.client.reconnect(e))}catch(e){if(e instanceof kn)return null}}return null}},Vn=240,Hn=250,Un=class{samples=new Float32Array(Vn);sorted=new Float32Array(Vn);count=0;push(e){e<=0||e>Hn||(this.samples[this.count%Vn]=e,this.count+=1)}percentile(e){let t=Math.min(this.count,Vn);if(t===0)return 0;let n=this.sorted.subarray(0,t);return n.set(this.samples.subarray(0,t)),n.sort(),n[Math.min(t-1,Math.floor(t*e))]}},Wn=1500,Gn=21,Kn=.8,qn=class{scale=1;elapsed=0;frames=0;minScale;constructor(e=.5){this.minScale=e}reset(){this.scale=1,this.elapsed=0,this.frames=0}push(e){if(e<=0||e>Hn||(this.elapsed+=e,this.frames+=1,this.elapsed<Wn))return!1;let t=this.elapsed/this.frames;return this.elapsed=0,this.frames=0,t<Gn||this.scale<=this.minScale?!1:(this.scale=Math.max(this.minScale,this.scale*Kn),!0)}},z=2048;function Jn(e){let t=e;return(e=0,n=1)=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0,e+t/4294967296*(n-e))}function B(e,t,n,r=1){return`hsl(${e} ${t}% ${n}% / ${r})`}function Yn(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);if(!r)throw Error(`2D canvas is not available`);return r.lineCap=`round`,r.lineJoin=`round`,r}function Xn(e){let t=new ce(e.canvas);return t.wrapS=re,t.wrapT=re,t.flipY=!1,t.premultiplyAlpha=!0,t.minFilter=se,t.magFilter=ue,t.anisotropy=4,t}function V(e,t,n,r,i,a=!0){let{width:o,height:s}=e.canvas;for(let c of[-o,0,o])for(let l of a?[-s,0,s]:[0]){let a=t+c,u=n+l;a<-r||u<-r||a>o+r||u>s+r||(e.save(),e.translate(a,u),i(),e.restore())}}function Zn(e,t,n,r,i){e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(t*.25,-n,t*.7,-n*.8,t,0),e.bezierCurveTo(t*.7,n*.8,t*.25,n,0,0),e.fillStyle=r,e.fill(),e.strokeStyle=i,e.lineWidth=Math.max(.8,t*.016),e.beginPath(),e.moveTo(0,0),e.lineTo(t*.94,0);for(let r=1;r<6;r+=1){let i=t*r/6.4,a=n*.62*Math.sin(r/6.4*Math.PI);e.moveTo(i,0),e.lineTo(i+t*.1,-a),e.moveTo(i,0),e.lineTo(i+t*.1,a)}e.stroke()}function Qn(e,t,n,r){e.strokeStyle=n,e.lineWidth=Math.max(1,t*.018),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(t*.5,r,t,r*1.6),e.stroke(),e.fillStyle=n;for(let n=1;n<15;n+=1){let i=n/15,a=t*i,o=2*r*i*(1-i)+r*1.6*i*i,s=t*.24*Math.sin(Math.PI*(.18+i*.8));for(let t of[-1,1])e.save(),e.translate(a,o),e.rotate(t*1.05),e.beginPath(),e.ellipse(s/2,0,s/2,s*.13,0,0,Math.PI*2),e.fill(),e.restore()}}function $n(e,t,n,r){for(let i=0;i<3;i+=1)e.save(),e.rotate(i*Math.PI*2/3),e.fillStyle=n,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(t*.3,-t*.75,t*1.15,-t*.6,t*.92,0),e.bezierCurveTo(t*1.15,t*.6,t*.3,t*.75,0,0),e.fill(),e.strokeStyle=r,e.lineWidth=t*.09,e.beginPath(),e.moveTo(t*.52,-t*.36),e.quadraticCurveTo(t*.8,0,t*.52,t*.36),e.stroke(),e.restore()}function er(e,t,n,r,i){e.fillStyle=r;for(let r=0;r<n;r+=1)e.save(),e.rotate(r*Math.PI*2/n),e.beginPath(),e.ellipse(t*.58,0,t*.46,t*.27,0,0,Math.PI*2),e.fill(),e.restore();e.fillStyle=i,e.beginPath(),e.arc(0,0,t*.24,0,Math.PI*2),e.fill()}function tr(e,t,n,r){let i=1.1+n()*.25;e.rotate(n()*.8-.4),e.beginPath();for(let n=0;n<=40;n+=1){let r=n/40*Math.PI*2,a=Math.cos(r),o=Math.sin(r),s=t*(.92+.08*Math.sin(r*2+t));e.lineTo(Math.sign(a)*Math.abs(a)**.8*s*i,o*s*.84)}e.closePath();let a=e.createRadialGradient(-t*.4,-t*.45,0,0,0,t*1.4);a.addColorStop(0,B(168,14,r+8)),a.addColorStop(1,B(178,30,r-9)),e.fillStyle=a,e.fill()}function nr(){let e=1024,t=Yn(e,e),n=Jn(20),r=(r,i)=>V(t,n(0,e),n(0,e),r,i);for(let e=0;e<26;e+=1){let e=n(70,170),i=B(n(140,172),40,n(9,14),.75);r(e,()=>{let n=t.createRadialGradient(0,0,0,0,0,e);n.addColorStop(0,i),n.addColorStop(1,`transparent`),t.fillStyle=n,t.fillRect(-e,-e,e*2,e*2)})}for(let r=0;r<2600;r+=1){let r=n(0,Math.PI),i=n(3,9);t.strokeStyle=B(n(118,165),38,n(13,23),n(.15,.5)),t.lineWidth=n(.8,2);let a=n(0,e),o=n(0,e);t.beginPath(),t.moveTo(a,o),t.lineTo(a+Math.cos(r)*i,o+Math.sin(r)*i),t.stroke()}for(let e=0;e<15;e+=1){let e=n(80,150),i=n(0,6.28),a=B(n(146,168),38,n(14,19),.9),o=n(-26,26);r(e+30,()=>{t.rotate(i),Qn(t,e,a,o)})}for(let e=0;e<34;e+=1){let e=n(34,78),i=n(0,6.28),a=n(128,172),o=n(13,20),s=B(a,42,o,.95);r(e+10,()=>{t.rotate(i),Zn(t,e,e*.34,s,B(a,40,o+6,.7))})}for(let e=0;e<13;e+=1){let e=n(8,24),i=n(17,21);r(e*2,()=>{t.save(),t.translate(e*.25,e*.4),t.fillStyle=`rgb(3 10 9 / 45%)`,t.beginPath(),t.ellipse(0,0,e*1.25,e*.95,0,0,6.3),t.fill(),t.restore(),tr(t,e,n,i)})}for(let r=0;r<11;r+=1){let r=n(0,e),i=n(0,e);for(let e=0;e<9;e+=1){let e=n(8,16),a=n(0,6.28),o=n(18,26);V(t,r+n(-60,60),i+n(-60,60),e*1.5,()=>{t.rotate(a),$n(t,e,B(138,42,o),B(120,34,o+10,.6))})}}let i=[[`hsl(220 42% 58%)`,`hsl(48 70% 60%)`],[`hsl(300 26% 56%)`,`hsl(44 70% 62%)`],[`hsl(46 32% 66%)`,`hsl(34 70% 50%)`]];for(let r=0;r<9;r+=1){let[a,o]=i[r%3],s=n(0,e),c=n(0,e);for(let e=0;e<4;e+=1){let e=n(5,9),r=n(0,6.28);V(t,s+n(-34,34),c+n(-34,34),e*2,()=>{t.rotate(r),t.globalAlpha=.4,er(t,e,5,a,o)})}}return Xn(t)}function rr(){let e=Yn(512,512),t=Jn(77);for(let n=0;n<30;n+=1){let r=t(90,200),i=t(0,6.28),a=t(158,196),o=6+n/30*8;V(e,t(0,512),t(0,512),r+20,()=>{e.rotate(i),n%4==0?Qn(e,r,B(a,46,o),t(-20,20)):Zn(e,r,r*.36,B(a,46,o),B(a,46,o+4,.8))})}return Xn(e)}function ir(){let e=Yn(z,512),t=Jn(5),n=(t,n,r,i)=>V(e,t,n,r,i,!1),r=e.createLinearGradient(0,60,0,260);r.addColorStop(0,`transparent`),r.addColorStop(1,`#06100e`),e.fillStyle=r,e.fillRect(0,0,z,512);let i=(r,i,a,o)=>{for(let s=0;s<r;s+=1){let r=t(50,96),s=t(-2.6,-.5),c=t(150,178),l=o+t(-2,4);n(t(0,z),t(i,a),r,()=>{e.rotate(s),Zn(e,r,r*.34,B(c,42,l),B(c,40,l+6,.7))})}};i(130,220,520,9),i(80,130,300,13);let a=(r,i,a,o,s)=>{let c=e=>{let t=e/z*Math.PI*2;return r+i*Math.sin(t*a+o)+i*.4*Math.sin(t*a*3+1)},l=t=>{e.beginPath();for(let n=-20;n<=2068;n+=8)e.lineTo(n,c(n)+t)};for(let r=0;r<z;r+=t(46,84)){let i=t()<.68?-1:1,a=Math.atan2(c(r+4)-c(r-4),8),o=s*t(1.5,2.3);n(r,c(r)+i*s/2,o*1.5,()=>{e.rotate(a+t(-.25,.25)),e.scale(1,i);let n=e.createLinearGradient(0,0,0,o);n.addColorStop(0,`hsl(12 30% 24%)`),n.addColorStop(1,`hsl(18 80% 74%)`),e.fillStyle=n,e.beginPath(),e.moveTo(-s*.42,-s*.2),e.quadraticCurveTo(s*.05,o*.35,s*.35,o),e.quadraticCurveTo(s*.4,o*.3,s*.5,-s*.2),e.fill()})}l(3),e.strokeStyle=`hsl(170 40% 5%)`,e.lineWidth=s+7,e.stroke(),l(0),e.strokeStyle=`hsl(14 26% 21%)`,e.lineWidth=s,e.stroke(),l(-s*.22),e.strokeStyle=`hsl(18 34% 36%)`,e.lineWidth=s*.24,e.stroke()};a(196,44,5,2,20),a(118,32,7,.4,25),a(108,36,4,3.4,18);for(let r=0;r<26;r+=1){let r=t(34,58),i=t(0,6.28),a=t(20,27);n(t(0,z),t(100,210),r,()=>{e.rotate(i),Zn(e,r,r*.36,B(152,44,a),B(140,40,a+10,.7))})}for(let r=0;r<12;r+=1){let i=t(20,32);n((r+t(.1,.9))/12*z,t(96,190),i*1.5,()=>{for(let t=0;t<4;t+=1){let n=i*(1-t*.23);e.fillStyle=B(342+t*4,58,21+t*8);for(let r=0;r<5;r+=1){let i=r/5*Math.PI*2+t*.7;e.beginPath(),e.arc(Math.cos(i)*n*.45,Math.sin(i)*n*.45,n*.55,0,6.3),e.fill()}}})}return Xn(e)}var ar=new Float32Array([-1,-1,1,-1,1,1,-1,1]),or=[0,1,2,0,2,3],sr=class{mesh;data;stride;capacity;buffer;constructor(e){this.stride=e.layout.reduce((e,[,t])=>e+t,0),this.capacity=e.capacity,this.data=new Float32Array(e.capacity*this.stride),this.buffer=new ae(this.data,this.stride),this.buffer.setUsage(fe);let t=new _e;t.setAttribute(`corner`,new de(ar,2)),t.setIndex(or);let n=0;for(let[r,i]of e.layout)t.setAttribute(r,new pe(this.buffer,i,n)),n+=i;t.instanceCount=0,this.mesh=new v(t,H(e)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=e.order,this.mesh.visible=!1}upload(e,t){t<=e||(this.buffer.addUpdateRange(e*this.stride,(t-e)*this.stride),this.buffer.needsUpdate=!0)}setCount(e){this.mesh.geometry.instanceCount=e,this.mesh.visible=e>0}commit(e){this.upload(0,e),this.setCount(e)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function H(e){return new h({glslVersion:ie,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,uniforms:e.uniforms,transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,toneMapped:!1})}function cr(){let e=new _e;return e.setAttribute(`corner`,new de(ar,2)),e.setIndex(or),e.instanceCount=1,e}var U=2048,W=1024,lr=512,G=80,ur=U/lr;Math.floor(W/G)-1;var dr=50,fr=8,pr=`Optima, Candara, "Noto Sans", Roboto, "Segoe UI", sans-serif`,mr=class{texture;crown;context;names=new Map;capacity=44;constructor(){let e=document.createElement(`canvas`);e.width=U,e.height=W;let t=e.getContext(`2d`);if(!t)throw Error(`2D canvas is not available`);this.context=t,this.texture=new ce(e),this.texture.flipY=!1,this.texture.premultiplyAlpha=!0,this.texture.minFilter=se,this.texture.magFilter=ue,this.texture.anisotropy=2,this.crown=this.drawCrown()}name(e){let t=this.names.get(e);if(t)return this.names.delete(e),this.names.set(e,t),t.region;let n=this.names.size;if(n>=this.capacity){let[e,t]=this.names.entries().next().value;this.names.delete(e),n=t.slot}let r=n%ur*lr,i=(1+Math.floor(n/ur))*G,a=this.draw(e,r,i,lr);return this.names.set(e,{region:a,slot:n}),a}draw(e,t,n,r){let{context:i}=this;i.clearRect(t,n,r,G),i.font=`700 ${dr}px ${pr}`,i.textBaseline=`middle`,i.lineJoin=`round`;let a=r-16,o=Math.min(a,Math.max(8,i.measureText(e).width)),s=n+G/2+3;return i.lineWidth=9,i.strokeStyle=`rgba(6, 20, 15, 0.8)`,i.strokeText(e,t+fr,s,a),i.fillStyle=`#f6ecd0`,i.fillText(e,t+fr,s,a),this.texture.needsUpdate=!0,{u0:t/U,v0:n/W,u1:(t+o+16)/U,v1:(n+G)/W,aspect:(o+16)/G}}drawCrown(){let{context:e}=this;e.save(),e.translate(4,4),e.beginPath(),e.moveTo(12,62),e.lineTo(4,22),e.lineTo(26,38),e.lineTo(44,8),e.lineTo(62,38),e.lineTo(84,22),e.lineTo(76,62),e.quadraticCurveTo(44,72,12,62),e.closePath();let t=e.createLinearGradient(0,8,0,68);t.addColorStop(0,`#fff0a8`),t.addColorStop(.55,`#ffc83d`),t.addColorStop(1,`#d98518`),e.lineJoin=`round`,e.lineWidth=7,e.strokeStyle=`#3d1f08`,e.stroke(),e.fillStyle=t,e.fill(),e.fillStyle=`#e8384f`,e.beginPath(),e.arc(44,50,6.5,0,Math.PI*2),e.fill(),e.fillStyle=`#5fd0ff`;for(let t of[23,65])e.beginPath(),e.arc(t,49,4.5,0,Math.PI*2),e.fill();return e.restore(),this.texture.needsUpdate=!0,{u0:0,v0:0,u1:96/U,v1:G/W,aspect:96/G}}dispose(){this.texture.dispose(),this.names.clear()}},K=`
vec4 projectWorld(vec2 world) {
  return projectionMatrix * modelViewMatrix * vec4(world, 0.0, 1.0);
}
`,hr=`
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
`,gr=`
const vec3 LIGHT = normalize(vec3(-0.45, -0.62, 0.72));
float specular(vec3 n, float power) {
  vec3 h = normalize(LIGHT + vec3(0.0, 0.0, 1.0));
  return pow(max(dot(n, h), 0.0), power);
}
`,_r=`
uniform highp sampler2D uSnakes;
flat out vec4 vBase;    // rgb, pattern
flat out vec4 vAccent;  // rgb, radius
flat out vec4 vDetail;  // rgb, length
flat out vec4 vState;   // boost, shield, molt, tangle
flat out vec4 vMore;    // nectar, dissolved distance, alpha, shed
void readSnake(float row) {
  int y = int(row + 0.5);
  vBase = texelFetch(uSnakes, ivec2(0, y), 0);
  vAccent = texelFetch(uSnakes, ivec2(1, y), 0);
  vDetail = texelFetch(uSnakes, ivec2(2, y), 0);
  vState = texelFetch(uSnakes, ivec2(3, y), 0);
  vMore = texelFetch(uSnakes, ivec2(4, y), 0);
}
`,vr=`
in vec2 corner;
in vec4 aBox; // center x, y, half width, half height
in vec4 aUv;  // u0, v0, u1, v1
in float aAlpha;
out vec2 vUv;
out float vAlpha;
${K}
void main() {
  vUv = mix(aUv.xy, aUv.zw, corner * 0.5 + 0.5);
  vAlpha = aAlpha;
  gl_Position = projectWorld(aBox.xy + corner * aBox.zw);
}
`,yr=`
precision highp float;
in vec2 vUv;
in float vAlpha;
uniform sampler2D uAtlas;
out vec4 outColor;
void main() {
  outColor = texture(uAtlas, vUv) * vAlpha;
}
`,br=`
in vec2 corner;
in vec4 aShape; // x, y, size, rotation
in vec4 aColor;
in vec2 aKind;  // shape, progress
out vec2 vP;
out float vSize;
flat out vec4 vColor;
flat out vec2 vKind;
uniform float uZoom;
${K}
void main() {
  vP = corner;
  vColor = aColor;
  vKind = aKind;
  vSize = aShape.z * uZoom;
  float c = cos(aShape.w);
  float s = sin(aShape.w);
  gl_Position = projectWorld(aShape.xy + mat2(c, s, -s, c) * corner * aShape.z);
}
`,xr=`
precision highp float;
in vec2 vP;
in float vSize;
flat in vec4 vColor;
flat in vec2 vKind;
uniform float uTime;
uniform float uMotion;
out vec4 outColor;
void main() {
  float r = length(vP);
  float px = 1.5 / max(vSize, 1.0);
  int kind = int(vKind.x + 0.5);
  float a = 0.0;
  float solid = 0.0; // 0 adds light, 1 covers
  if (kind == 0) {
    float g = max(0.0, 1.0 - r);
    a = g * g * (0.55 + 0.45 * g) + smoothstep(0.24, 0.12, r) * 0.6;
  } else if (kind == 1) {
    float d = length(vec2(vP.x, abs(vP.y) + 0.45)) - 1.02;
    a = 1.0 - smoothstep(-px, px, d);
    a *= 0.72 + 0.28 * smoothstep(0.0, 0.4, abs(vP.y));
    solid = 0.85;
  } else if (kind == 2) {
    float w = 0.16 * (1.0 - vKind.y) + px;
    a = 1.0 - smoothstep(0.0, w, abs(r - 0.88));
  } else if (kind == 3) {
    float s = max(0.0, 1.0 - r);
    a = s * smoothstep(0.16, 0.0, abs(vP.x * vP.y) * 6.0) * 1.3;
  } else if (kind == 4) {
    // Field lines: arcs sliding towards the mouth.
    float flow = fract(r * 2.6 + uTime * 0.75 * uMotion);
    float arc = smoothstep(0.0, 0.1, flow) * smoothstep(0.26, 0.12, flow);
    float sectors = smoothstep(0.1, 0.32, cos(atan(vP.y, vP.x) * 6.0 + floor(r * 2.6 + uTime * 0.75 * uMotion) * 1.6));
    a = arc * sectors * (1.0 - r) * smoothstep(0.12, 0.3, r) * 1.3;
    a += (1.0 - smoothstep(0.0, px * 1.5, abs(r - 0.985))) * 0.4;
  } else {
    vec2 q = vP * vec2(1.0, 1.0);
    a = 1.0 - smoothstep(0.55 - px, 0.55 + px, length(q));
    a += smoothstep(0.22, 0.1, length(q + vec2(0.18, 0.2))) * 0.5;
    solid = 0.6;
  }
  a *= vColor.a;
  outColor = vec4(vColor.rgb * a, min(1.0, a) * solid);
}
`,Sr=`
in vec2 corner;
in vec4 aItem; // x, y, radius, age
in float aKind;
uniform float uTime;
uniform float uMotion;
out vec2 vP;
flat out float vKind;
${K}
void main() {
  float pop = clamp(aItem.w * 1.8, 0.0, 1.0);
  float scale = pop * (1.0 + 0.5 * sin(pop * 3.1416));
  vKind = aKind;
  float reach = aKind > 2.5 ? 4.2 : 2.5;
  vP = corner * reach;
  float bob = sin(uTime * 1.9 + aItem.x) * 0.12 * uMotion;
  gl_Position = projectWorld(aItem.xy + (corner * reach + vec2(0.0, bob)) * aItem.z * scale);
}
`,Cr=`
precision highp float;
in vec2 vP;
flat in float vKind;
uniform float uTime;
uniform float uMotion;
out vec4 outColor;
${gr}
float px;
vec4 over(vec4 top, vec4 below) {
  return top + below * (1.0 - top.a);
}
vec4 paint(vec3 color, float d) {
  float a = 1.0 - smoothstep(-px, px, d);
  return vec4(color * a, a);
}
/** Rounded look from a distance: light comes from the upper left. */
float relief(float d, vec2 grad, float width) {
  float rise = clamp(-d / width, 0.0, 1.0);
  float z = sqrt(max(0.0, 1.0 - (1.0 - rise) * (1.0 - rise)));
  return max(0.0, dot(normalize(vec3(grad * (1.0 - rise), z + 0.02)), LIGHT));
}
void main() {
  px = fwidth(vP.x) * 0.8;
  float r = length(vP);
  int kind = int(vKind + 0.5);
  vec3 tint = kind == 0 ? vec3(1.0, 0.36, 0.3) : kind == 2 ? vec3(0.66, 0.86, 1.0) : vec3(1.0, 0.76, 0.3);
  float glow = max(0.0, 1.0 - r / 2.5);
  vec4 c = vec4(tint * glow * glow * 0.7, glow * 0.1);
  c = over(vec4(0.0, 0.0, 0.0, 0.34) * (1.0 - smoothstep(0.7, 1.35, length((vP - vec2(0.18, 0.5)) * vec2(0.9, 1.2)))), c);
  if (kind == 0) {
    // Horseshoe magnet
    vec2 p = vP + vec2(0.0, 0.12);
    float arc = p.y < 0.0 ? abs(length(p) - 0.82) : abs(abs(p.x) - 0.82);
    float d = max(arc - 0.34, p.y - 1.05);
    vec2 g = p.y < 0.0 ? normalize(p) * sign(length(p) - 0.82) : vec2(sign(abs(p.x) - 0.82) * sign(p.x), 0.0);
    float light = relief(arc - 0.34, g, 0.34);
    c = over(paint(vec3(0.2, 0.03, 0.05), d - 0.1), c);
    vec3 body = p.y > 0.56 ? vec3(0.96, 0.95, 0.9) : vec3(0.98, 0.25, 0.24);
    c = over(paint(body * (0.5 + 0.7 * light), d), c);
    float t = uTime * 3.0;
    float spark = abs(vP.y - 1.42 - 0.13 * sin(vP.x * 9.0 + t)) - 0.05;
    c += paint(vec3(1.0, 0.8, 0.6), max(spark, abs(vP.x) - 0.95)) * (0.5 + 0.3 * sin(t * 2.0));
  } else if (kind == 1) {
    // Blossom with a drop of nectar
    float turn = sin(uTime * 0.6) * 0.16 * uMotion;
    vec2 p = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * vP;
    float sector = 6.2832 / 6.0;
    float a = atan(p.y, p.x);
    a = mod(a + sector * 0.5, sector) - sector * 0.5;
    vec2 q = vec2(cos(a), sin(a)) * r;
    float petal = length((q - vec2(0.9, 0.0)) * vec2(1.0, 1.75)) - 0.68;
    c = over(paint(vec3(0.34, 0.09, 0.22), petal - 0.09), c);
    vec3 pink = mix(vec3(1.0, 0.9, 0.93), vec3(0.98, 0.5, 0.66), smoothstep(1.4, 0.4, r));
    c = over(paint(pink * (0.82 + 0.18 * smoothstep(0.0, 0.12, abs(q.y))), petal), c);
    vec2 h = vP - vec2(0.0, 0.1);
    float drop = length(vec2(h.x * (1.0 + max(0.0, -h.y) * 0.9), h.y)) - 0.6;
    c = over(paint(vec3(0.5, 0.24, 0.02), drop - 0.07), c);
    float light = relief(drop, normalize(h + 0.001), 0.6);
    vec3 honey = mix(vec3(0.95, 0.5, 0.06), vec3(1.0, 0.84, 0.32), light);
    c = over(paint(honey, drop), c);
    c = over(paint(vec3(1.0, 0.98, 0.86), length((h + vec2(0.2, 0.22)) * vec2(1.0, 1.3)) - 0.12), c);
  } else if (kind == 2) {
    // A coil of shed skin
    float turn = atan(vP.y, vP.x) / 6.2832;
    float coil = r * 1.7 - turn + uTime * 0.12 * uMotion;
    float lane = abs(fract(coil) - 0.5);
    float disc = r - 1.32;
    c = over(paint(vec3(0.1, 0.16, 0.24), disc - 0.1), c);
    vec3 pearl = 0.72 + 0.28 * cos(6.2832 * (vec3(0.0, 0.33, 0.67) + r * 0.5 + turn + uTime * 0.15));
    float scales = 0.86 + 0.14 * sin(turn * 6.2832 * 16.0);
    vec3 skin = pearl * scales * (1.12 - lane * 1.1);
    skin = mix(skin, vec3(0.14, 0.2, 0.3), smoothstep(0.38, 0.45, lane));
    c = over(paint(skin, disc), c);
    c = over(paint(vec3(1.0), length((vP + vec2(0.5, 0.62)) * vec2(1.0, 1.5)) - 0.14) * 0.8, c);
  } else {
    // Golden apple in turning rays
    float a = atan(vP.y, vP.x);
    float ray = pow(0.5 + 0.5 * cos(a * 8.0 + uTime * 0.7 * uMotion), 5.0);
    ray += 0.6 * pow(0.5 + 0.5 * cos(a * 5.0 - uTime * 0.45 * uMotion), 7.0);
    float fade = max(0.0, 1.0 - r / 4.2);
    c += vec4(vec3(1.0, 0.76, 0.26) * ray * fade * fade * 0.85, 0.0);
    vec2 p = vP * 0.86;
    vec2 q = vec2(abs(p.x), p.y);
    float d = length((q - vec2(0.46, 0.04 + 0.1 * q.x)) * vec2(1.0, 0.92)) - 0.86;
    c = over(paint(vec3(0.42, 0.2, 0.02), d - 0.08), c);
    vec2 g = normalize(vec2(sign(p.x) * (q.x - 0.46), p.y) + 0.0001);
    float light = relief(d, mix(vec2(p.x, p.y) * 0.8, g, 0.35), 0.82);
    vec3 gold = mix(vec3(0.86, 0.45, 0.05), vec3(1.0, 0.9, 0.42), light);
    c = over(paint(gold, d), c);
    c = over(paint(vec3(1.0, 1.0, 0.9), length((p + vec2(0.6, 0.38)) * mat2(0.8, 0.6, -0.6, 0.8) * vec2(1.7, 1.0)) - 0.24) * 0.9, c);
    float stem = max(abs(p.x - 0.12 * (p.y + 0.6) * (p.y + 0.6)) - 0.06, abs(p.y + 0.95) - 0.32);
    c = over(paint(vec3(0.36, 0.2, 0.1), stem), c);
    vec2 l = mat2(0.86, -0.5, 0.5, 0.86) * (p - vec2(0.5, -1.12));
    float leaf = length(vec2(l.x, abs(l.y) + 0.3)) - 0.54;
    c = over(paint(vec3(0.42, 0.82, 0.32) * (0.8 + 0.4 * smoothstep(0.0, 0.06, abs(l.y))), leaf), c);
  }
  outColor = c;
}
`,wr=`
in vec2 aAt;
in vec3 aRim; // normal x, y and side; all zero for the interior
uniform vec2 uCenter;
uniform float uT;
uniform float uWidth;
out vec2 vWorld;
out float vRim;
out float vSide;
${K}
void main() {
  float pull = smoothstep(0.22, 1.0, uT);
  vec2 at = mix(aAt, uCenter, pull * pull * 0.96);
  vRim = abs(aRim.z);
  vSide = aRim.z;
  vWorld = at - uCenter;
  at += aRim.xy * aRim.z * uWidth * (1.0 - uT * 0.6);
  gl_Position = projectWorld(at);
}
`,Tr=`
precision highp float;
in vec2 vWorld;
in float vRim;
in float vSide;
uniform vec3 uColor;
uniform float uT;
uniform float uTime;
out vec4 outColor;
${hr}
void main() {
  float fade = 1.0 - uT;
  if (vRim > 0.001) {
    float line = 1.0 - abs(vSide);
    vec3 c = mix(uColor, vec3(1.0), smoothstep(0.45, 0.85, line)) * line;
    outColor = vec4(c, line * 0.4) * min(1.0, fade * 1.7) * 1.25;
    return;
  }
  float r = length(vWorld);
  float a = atan(vWorld.y, vWorld.x);
  float swirl = 0.5 + 0.5 * sin(a * 5.0 + r * 0.035 - uT * 16.0);
  float flash = exp(-uT * 5.5);
  float level = fade * (0.3 + 0.34 * swirl) + flash * 0.55;
  outColor = vec4(mix(uColor, vec3(1.0), flash * 0.5) * level, level * 0.45);
}
`,Er=`
in vec2 corner;
uniform vec4 uEnds; // from x, y to x, y
uniform float uWidth;
out vec2 vP;
${K}
void main() {
  vec2 d = uEnds.zw - uEnds.xy;
  float l = max(1.0, length(d));
  vec2 dir = d / l;
  vP = vec2((corner.x * 0.5 + 0.5) * l / uWidth, corner.y);
  vec2 at = uEnds.xy + d * (corner.x * 0.5 + 0.5) + vec2(-dir.y, dir.x) * corner.y * uWidth;
  gl_Position = projectWorld(at);
}
`,Dr=`
precision highp float;
in vec2 vP;
uniform float uTime;
uniform float uAlpha;
uniform vec3 uColor;
out vec4 outColor;
void main() {
  float px = fwidth(vP.y);
  float along = abs(fract(vP.x / 6.0 - uTime * 1.6) - 0.5) * 6.0;
  float d = length(vec2(max(0.0, along - 0.9), vP.y)) - 0.8;
  float a = (1.0 - smoothstep(-px, px, d)) * uAlpha;
  outColor = vec4(uColor * a, a * 0.7);
}
`,Or=128,kr=24,Ar=40,jr=class{layer;atlas=new mr;count=0;constructor(e){this.layer=new sr({vertexShader:vr,fragmentShader:yr,uniforms:{uAtlas:{value:this.atlas.texture}},layout:[[`aBox`,4],[`aUv`,4],[`aAlpha`,1]],capacity:Or,order:e})}update(e,t,n){this.count=0;for(let r of e){if(!r.shown||r.fate!==P.Living)continue;let e=r.y-r.r*1.35;if(r.isLeader){let t=r.r*1.7;this.push(r.x,e-t*.32,t,this.atlas.crown,r.alpha),e-=t*.72}if(!n.names||r.own||r.name===``)continue;let i=Math.max(kr,Math.min(Ar,r.r*t.zoom*1.5))/t.zoom,a=this.atlas.name(r.name);this.push(r.x,e-i*.42,i,a,r.alpha*.92)}this.layer.commit(this.count)}push(e,t,n,r,i){if(this.count>=Or)return;let{data:a,stride:o}=this.layer,s=this.count*o;a[s]=e,a[s+1]=t,a[s+2]=n*r.aspect/2,a[s+3]=n/2,a[s+4]=r.u0,a[s+5]=r.v0,a[s+6]=r.u1,a[s+7]=r.v1,a[s+8]=i,this.count+=1}dispose(){this.layer.dispose(),this.atlas.dispose()}},Mr=3,Nr=E(0xffffff);function Pr(e){let t=[],n=Math.max(1,Math.floor(e.length/2/160));for(let r=0;r+1<e.length;r+=n*2)t.push(new g(e[r],e[r+1]));let r=t.length,i=[],a=[],o=[];for(let e of t)i.push(e.x,e.y),a.push(0,0,0);for(let e of ee.triangulateShape(t,[]))o.push(...e);for(let e=0;e<r;e+=1){let n=t[(e+r-1)%r],s=t[(e+1)%r],c=Math.hypot(s.x-n.x,s.y-n.y)||1,l=-(s.y-n.y)/c,u=(s.x-n.x)/c;for(let n of[-1,1])i.push(t[e].x,t[e].y),a.push(l,u,n);let d=r+e*2,f=r+(e+1)%r*2;o.push(d,d+1,f,f,d+1,f+1)}let s=new me;return s.setAttribute(`aAt`,new de(new Float32Array(i),2)),s.setAttribute(`aRim`,new de(new Float32Array(a),3)),s.setIndex(o),s}var Fr=class{group=new le;meshes=[];shown=[];constructor(e,t){for(let n=0;n<Mr;n+=1){let n=H({vertexShader:wr,fragmentShader:Tr,uniforms:{uTime:e.uTime,uCenter:{value:[0,0]},uColor:{value:Nr},uT:{value:0},uWidth:{value:17}}}),r=new v(Pr([0,0,1,0,0,1]),n);r.renderOrder=t,r.frustumCulled=!1,this.meshes.push(r),this.shown.push(null),this.group.add(r)}}update(e){let t=Math.max(0,e.length-Mr);for(let n=0;n<Mr;n+=1){let r=e[t+n]??null,i=this.meshes[n];if(i.visible=r!==null,!r){this.shown[n]=null;continue}let{uniforms:a}=i.material;this.shown[n]!==r&&(this.shown[n]=r,i.geometry.dispose(),i.geometry=Pr(r.points),a.uColor.value=O(r.skin).glow,a.uCenter.value=[r.centerX,r.centerY]),a.uT.value=r.t}}},Ir=.09;function Lr(e,t){let n=0;for(let r=0;r<6;r+=1){let i=e.bulgeAt[r];if(i<0)continue;let a=(t-i)/(e.r*1.6);a>-3&&a<3&&(n+=e.bulgeSize[r]*Math.exp(-a*a))}return je(e.r,e.length,t)*(1+.32*(1-Math.exp(-n)))}var Rr=class{data;pairs=0;maxPairs;px;py;pd;constructor(e,t){this.maxPairs=e,this.data=new Float32Array(e*2*8),this.px=new Float32Array(t*2),this.py=new Float32Array(t*2),this.pd=new Float32Array(t*2)}clear(){this.pairs=0}pair(e,t,n,r,i,a,o){if(this.pairs>=this.maxPairs)return;let{data:s}=this,c=this.pairs*2*8;for(let l=-1;l<=1;l+=2)s[c]=e,s[c+1]=t,s[c+2]=n,s[c+3]=r,s[c+4]=l,s[c+5]=i,s[c+6]=a,s[c+7]=o,c+=8;this.pairs+=1}add(e,t,n,r){let{px:i,py:a,pd:o}=this,s=this.refine(t);if(s<2)return;let c=e.r*3.4,l=r.halfWidth+c,u=r.halfHeight+c,d=!1,f=0,p=1;for(let t=s-1;t>=0;--t){let c=i[t],m=a[t];if(!(Math.abs(c-r.x)<l&&Math.abs(m-r.y)<u)){d&&this.pair(c,m,f,p,o[t],0,n),d=!1;continue}let ee=Math.max(0,t-1),te=Math.min(s-1,t+1),h=i[ee]-i[te],g=a[ee]-a[te];t===0&&(h=Math.cos(e.angle),g=Math.sin(e.angle));let _=Math.hypot(h,g);_>1e-4&&(f=-g/_,p=h/_),d||this.pair(c,m,f,p,o[t],0,n),d=!0,this.pair(c,m,f,p,o[t],Lr(e,o[t]),n)}d&&this.pair(i[0],a[0],f,p,0,0,n)}refine(e){let{px:t,py:n,pd:r}=this,{x:i,y:a,d:o,count:s}=e,c=0;for(let e=0;e<s;e+=1){if(t[c]=i[e],n[c]=a[e],r[c]=o[e],c+=1,e<1||e+2>=s)continue;let l=i[e]-i[e-1],u=a[e]-a[e-1],d=i[e+2]-i[e+1],f=a[e+2]-a[e+1];Math.abs(l*f-u*d)<Ir*Math.hypot(l,u)*Math.hypot(d,f)||(t[c]=(9*(i[e]+i[e+1])-i[e-1]-i[e+2])/16,n[c]=(9*(a[e]+a[e+1])-a[e-1]-a[e+2])/16,r[c]=(o[e]+o[e+1])/2,c+=1)}return c}},zr=`
in vec2 corner;
in vec4 aShape; // x, y, radius, birth (negative: -1 - progress of the flight to a mouth)
in vec4 aTint;  // rgb, kind
uniform float uTime;
uniform float uMotion;
out vec2 vP;
out float vPulse;
flat out vec4 vTint;
flat out float vSeed;
${K}
void main() {
  float seed = fract(sin(dot(aShape.xy, vec2(12.9898, 78.233))) * 43758.5453);
  vec2 at = aShape.xy;
  float scale;
  if (aShape.w < 0.0) {
    float t = -1.0 - aShape.w;
    seed = fract(aTint.r * 7.0 + aTint.g * 3.0);
    scale = 1.15 - t * 0.55;
    vPulse = 1.6;
  } else {
    float age = uTime - aShape.w;
    float pop = clamp(age * 3.2, 0.0, 1.0);
    scale = pop * (1.0 + 0.45 * sin(pop * 3.1416));
    float wave = sin(uTime * (1.5 + seed) + seed * 40.0) * uMotion;
    at += vec2(cos(uTime * 0.9 + seed * 30.0), sin(uTime * 1.3 + seed * 50.0)) * 1.6 * uMotion;
    scale *= 1.0 + wave * 0.07;
    vPulse = 1.0 + wave * 0.28;
  }
  vP = corner * 2.7;
  vTint = aTint;
  vSeed = seed;
  gl_Position = projectWorld(at + corner * aShape.z * 2.7 * scale);
}
`,Br=`
precision highp float;
in vec2 vP;
in float vPulse;
flat in vec4 vTint;
flat in float vSeed;
out vec4 outColor;
${gr}
float ball(vec2 p, vec2 c, float r, float px, out vec3 n) {
  vec2 d = (p - c) / r;
  float l = length(d);
  n = vec3(d, sqrt(max(0.0, 1.0 - l * l)));
  return 1.0 - smoothstep(1.0 - px / r, 1.0 + px / r, l);
}
void main() {
  float px = fwidth(vP.x) * 0.75;
  float r = length(vP);
  float glow = max(0.0, 1.0 - r / 2.7);
  glow *= glow;
  vec3 color = vTint.rgb * glow * 0.5 * vPulse;
  float alpha = 0.0;

  float turn = vSeed * 6.2832;
  vec2 p = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * vP;
  vec3 n;
  if (vTint.a < 0.5) {
    // Berry with a tiny crown of sepals.
    alpha = ball(vP, vec2(0.0), 0.92, px, n);
    float light = 0.5 + 0.62 * max(0.0, dot(n, LIGHT));
    vec3 skin = vTint.rgb * light + vTint.rgb * 0.22 * (1.0 - n.z);
    float a = atan(p.y - 0.1, p.x);
    float star = length(p - vec2(0.0, 0.1)) - (0.2 + 0.1 * cos(a * 5.0));
    skin = mix(skin, vTint.rgb * 0.32, 1.0 - smoothstep(-px, px, star));
    skin += specular(n, 40.0) * 0.9;
    color = mix(color, skin, alpha);
  } else if (vTint.a < 1.5) {
    // Fruit: a glossy drop-shaped body with a leaf.
    vec2 leafP = p - vec2(0.42, -0.98);
    leafP = mat2(0.8, -0.6, 0.6, 0.8) * leafP;
    float leaf = length(vec2(leafP.x, abs(leafP.y) + 0.34)) - 0.62;
    float leafA = 1.0 - smoothstep(-px, px, leaf);
    vec3 green = mix(vec3(0.24, 0.62, 0.3), vec3(0.62, 0.95, 0.45), smoothstep(-0.1, 0.4, leafP.x));
    green *= 0.75 + 0.35 * smoothstep(0.0, px * 2.0, abs(leafP.y));
    color = mix(color, green, leafA);
    vec3 n2;
    float left = ball(p, vec2(-0.34, 0.06), 0.78, px, n);
    float right = ball(p, vec2(0.34, 0.06), 0.78, px, n2);
    bool isRight = p.x > 0.0;
    vec3 m = isRight ? n2 : n;
    float body = max(left, right);
    m.xy = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * m.xy;
    vec3 skin = vTint.rgb * (0.46 + 0.7 * max(0.0, dot(m, LIGHT)));
    skin *= 0.78 + 0.22 * smoothstep(0.0, 0.22, abs(p.x));
    skin += specular(m, 36.0);
    color = mix(color, skin, body);
    alpha = max(leafA, body);
  } else {
    // Remains and droppings: a glowing scale, still in the colour of its snake.
    vec2 q = p;
    float shape = length(vec2(q.x, abs(q.y) + 0.42)) - 1.08;
    alpha = 1.0 - smoothstep(-px, px, shape);
    float ridge = smoothstep(0.5, 0.0, abs(q.y));
    vec3 skin = vTint.rgb * (0.62 + 0.55 * ridge);
    skin += vec3(1.0, 0.97, 0.86) * smoothstep(0.42, 0.0, length(q * vec2(0.9, 1.7))) * 0.55;
    color = mix(color + vTint.rgb * glow * 0.45, skin, alpha);
  }
  outColor = vec4(color, max(alpha, glow * 0.12));
}
`,Vr=`
in vec2 corner;
uniform vec4 uView; // camera x, y, half width, half height
out vec2 vWorld;
out vec2 vCorner;
void main() {
  vCorner = corner;
  vWorld = uView.xy + corner * uView.zw;
  gl_Position = vec4(corner.x, -corner.y, 0.0, 1.0);
}
`,Hr=`
precision highp float;
in vec2 vWorld;
in vec2 vCorner;
uniform vec4 uView;
uniform float uTime;
uniform float uMotion;
uniform float uRadius;
uniform float uDanger;
uniform sampler2D uGround;
uniform sampler2D uUndergrowth;
uniform sampler2D uHedge;
out vec4 outColor;
${hr}
void main() {
  vec2 p = vWorld;
  float broad = valueNoise(p * 0.0021 + 7.0);
  float patches = valueNoise(p * 0.0062 + 31.0);

  // Soil: from teal ink to warm loam.
  vec3 color = mix(vec3(0.022, 0.094, 0.088), vec3(0.074, 0.088, 0.046), smoothstep(0.25, 0.8, broad));

  // Undergrowth lies deeper, so it lags behind the camera.
  vec2 deep = p - uView.xy * 0.16;
  vec4 under = texture(uUndergrowth, deep / 620.0);
  color = mix(color, under.rgb, under.a * 0.85);

  vec4 ground = texture(uGround, p / 1100.0);
  #ifdef RICH_GARDEN
  // A second, turned and larger layer breaks up the repetition.
  vec2 q = mat2(0.82, 0.57, -0.57, 0.82) * p;
  vec4 other = texture(uGround, q / 1490.0 + 0.37);
  float blend = smoothstep(0.42, 0.62, patches);
  ground = mix(ground, other, blend);
  #endif
  color = color * (1.0 - ground.a) + ground.rgb;

  // Moon pools drifting through an unseen canopy.
  float drift = uTime * 0.012 * uMotion;
  float pool = valueNoise(p * 0.0034 + vec2(drift, -drift * 0.7));
  pool = smoothstep(0.38, 0.86, pool * 0.72 + patches * 0.34);
  color *= 0.86 + pool * 0.62;
  color += vec3(0.01, 0.034, 0.042) * pool;
  color = mix(color, color * vec3(1.22, 1.0, 0.82), smoothstep(0.5, 0.9, broad));

  // Heather patches: a hint of plum between the greens.
  float heather = smoothstep(0.62, 0.9, valueNoise(p * 0.0016 + 83.0));
  color = mix(color, color * vec3(1.22, 0.92, 1.25), heather * 0.7);

  // The hedge ring.
  float r = length(p);
  float edge = r - uRadius;
  if (edge > -420.0) {
    float around = atan(p.y, p.x) / 6.28318530718;
    float repeats = max(1.0, floor(uRadius * 6.2832 / 1150.0));
    float strip = 288.0;
    float v = (edge + 46.0) / strip;
    // The angle jumps by a full turn once; its derivative must not.
    vec2 uv = vec2(around * repeats, clamp(v, 0.002, 0.998));
    float du = length(vec2(dFdx(p.x), dFdy(p.y))) / 1150.0;
    vec4 hedge = textureGrad(uHedge, uv, vec2(du, 0.0), vec2(0.0, du * 4.0));
    hedge *= step(0.0, v);

    vec3 ember = mix(vec3(1.0, 0.55, 0.3), vec3(1.0, 0.16, 0.12), uDanger);
    float pulse = 1.0 + uDanger * 0.35 * sin(uTime * 7.0);
    float halo = exp(-max(0.0, -edge) / (46.0 + uDanger * 70.0)) * step(edge, 60.0);
    color += ember * halo * (0.2 + uDanger * 0.3) * pulse;

    float shadow = smoothstep(-120.0, 0.0, edge) * 0.5;
    color *= 1.0 - shadow * (1.0 - halo * 0.6);
    float lit = 0.72 + 0.95 * exp(-max(0.0, edge) / 60.0);
    color = color * (1.0 - hedge.a) + hedge.rgb * lit * mix(vec3(1.0), ember * 1.3, 0.35 + uDanger * 0.3);

    // The deadly line itself.
    float wobble = sin(around * repeats * 40.0) * 2.0;
    float line = exp(-abs(edge + wobble) / 3.2);
    color += ember * line * (0.5 + uDanger * 0.5) * pulse;
    float beyond = smoothstep(150.0, 260.0, edge);
    color = mix(color, under.rgb * 0.6 + vec3(0.008, 0.02, 0.02), beyond);
  }

  color *= 1.0 - 0.34 * smoothstep(0.55, 1.5, length(vCorner));
  outColor = vec4(color, 1.0);
}
`,Ur=`
in vec4 aSpine; // centre x, y, unit normal x, y
in vec4 aSkin;  // side (-1, 1), distance behind the head, radius, table row
`,Wr=`
${Ur}
out float vSide;
out float vD;
${_r}
${K}
void main() {
  readSnake(aSkin.w);
  vSide = aSkin.x;
  vD = aSkin.y;
  float reach = 1.75 + vState.x * 1.5;
  vec2 at = aSpine.xy + aSpine.zw * aSkin.x * aSkin.z * reach;
  at += vec2(0.34, 0.52) * aSkin.z * (1.0 - vState.x);
  gl_Position = projectWorld(at);
}
`,Gr=`
precision highp float;
in float vSide;
in float vD;
flat in vec4 vBase;
flat in vec4 vAccent;
flat in vec4 vDetail;
flat in vec4 vState;
flat in vec4 vMore;
uniform float uTime;
out vec4 outColor;
void main() {
  float t = 1.0 - abs(vSide);
  float shade = smoothstep(0.0, 0.62, t) * 0.5;
  float wave = 0.7 + 0.3 * sin(vD / vAccent.a * 0.55 + uTime * 16.0);
  float glow = t * t * vState.x * 0.75 * wave;
  float alive = step(vMore.y, vD) * vMore.z * (1.0 - vMore.w * 0.7);
  vec3 light = max(vBase.rgb, vAccent.rgb * 0.8);
  outColor = vec4(light * glow, shade * (1.0 - vState.x * 0.75)) * alive;
}
`,Kr=`1.42`,qr=`
${Ur}
out float vU;
out float vD;
out vec2 vN;
${_r}
${K}
void main() {
  readSnake(aSkin.w);
  vU = aSkin.x * ${Kr};
  vD = aSkin.y;
  vN = aSpine.zw;
  gl_Position = projectWorld(aSpine.xy + aSpine.zw * vU * aSkin.z);
}
`,Jr=`
precision highp float;
in float vU;
in float vD;
in vec2 vN;
flat in vec4 vBase;
flat in vec4 vAccent;
flat in vec4 vDetail;
flat in vec4 vState;
flat in vec4 vMore;
uniform float uTime;
uniform float uMotion;
out vec4 outColor;
${hr}
${gr}

/** Antialiased step whose blur never exceeds the pattern itself. */
float edgeOf(float value, float w) {
  return smoothstep(-w, w, value);
}
float triangleWave(float x) {
  return abs(fract(x) * 2.0 - 1.0);
}

/** @param l length in body radii, a angle around the body (-1..1) */
vec3 skinPattern(float l, float a) {
  float w = fwidth(l) * 0.8 + 0.012;
  float wa = fwidth(a) * 0.8 + 0.012;
  vec3 base = vBase.rgb;
  vec3 accent = vAccent.rgb;
  vec3 detail = vDetail.rgb;
  int kind = int(vBase.a + 0.5);
  if (kind == 0) { // Bands, each framed by a thin ring
    float t = triangleWave(l / 5.2) * 2.6;
    vec3 c = mix(base, detail, edgeOf(1.18 - t, w));
    return mix(c, accent, edgeOf(0.84 - t, w));
  }
  if (kind == 1) { // Diamonds down the back
    float t = triangleWave(l / 3.6) * 1.8;
    float d = t * 0.62 + abs(a) * 1.35;
    vec3 c = mix(base, detail, edgeOf(1.02 - d, w + wa));
    c = mix(c, accent, edgeOf(0.84 - d, w + wa));
    return mix(c, base * 1.12, edgeOf(0.32 - d, w + wa));
  }
  if (kind == 2) { // Stripes along the body
    vec3 c = mix(base, accent, edgeOf(0.17 - abs(a), wa));
    c = mix(c, detail, edgeOf(0.085 - abs(abs(a) - 0.36), wa));
    return mix(c, accent, edgeOf(0.075 - abs(abs(a) - 0.64), wa));
  }
  if (kind == 3) { // The adder's zigzag
    float line = (triangleWave(l / 3.0) - 0.5) * 0.84;
    float d = abs(a - line) * 0.8;
    vec3 c = mix(base, detail, edgeOf(0.36 - d, wa + w * 0.4));
    c = mix(c, accent, edgeOf(0.26 - d, wa + w * 0.4));
    float dots = length(vec2((fract(l / 1.5) - 0.5) * 1.5, (abs(a) - 0.86) * 1.6));
    return mix(c, accent, edgeOf(0.2 - dots, w + wa));
  }
  if (kind == 4) { // Spots in alternating rows
    float row = floor(l / 1.5);
    float side = mod(row, 2.0) * 0.9 - 0.45;
    vec2 p = vec2((fract(l / 1.5) - 0.5) * 1.5, (a - side) * 1.55);
    float d = length(p);
    vec3 c = mix(base, detail, edgeOf(0.62 - d, w + wa));
    c = mix(c, accent, edgeOf(0.44 - d, w + wa));
    vec2 q = vec2(p.x, (a + side) * 1.55);
    return mix(c, detail, edgeOf(0.17 - length(q), w + wa));
  }
  // Large overlapping scales
  vec2 g = vec2(l / 1.15, a * 2.5);
  g.y += mod(floor(g.x), 2.0) * 0.5;
  vec2 f = vec2(fract(g.x), fract(g.y) - 0.5);
  float d = f.x + f.y * f.y * 2.2;
  vec3 c = mix(base, accent, smoothstep(0.25, 1.05, d));
  c = mix(c, detail, edgeOf(0.16 - f.x, w) * 0.65);
  return c * (0.8 + 0.2 * edgeOf(0.47 - abs(f.y), wa * 2.0));
}

void main() {
  float au = abs(vU);
  float px = fwidth(vU);
  float inside = 1.0 - smoothstep(1.0 - px, 1.0 + px * 0.5, au);
  float reach = clamp((au - 1.0) / (${Kr} - 1.0), 0.0, 1.0);
  float contact = (1.0 - reach) * (1.0 - reach) * 0.55;

  float u = clamp(vU, -1.0, 1.0);
  float z = sqrt(max(0.0, 1.0 - u * u));
  float a = asin(u) * 0.63662;
  float l = vD / vAccent.a;
  vec3 n = vec3(vN * u, z);

  vec3 skin = skinPattern(l, a);

  // Fine scales: a raised, staggered lattice that appears once it is large enough to resolve.
  vec2 g = vec2(l * 3.4, a * 6.0);
  float fine = 1.0 - smoothstep(0.16, 0.42, fwidth(g.x));
  if (fine > 0.0) {
    g.y += mod(floor(g.x), 2.0) * 0.5;
    vec2 f = fract(g) - 0.5;
    float bump = 1.0 - smoothstep(0.1, 0.62, length(f * vec2(0.95, 1.15)));
    skin *= 1.0 + (bump - 0.55) * 0.34 * fine;
    n = normalize(n + vec3(vN * f.y * 0.35 + vec2(vN.y, -vN.x) * f.x * 0.3, 0.0) * fine);
  }

  float belly = smoothstep(0.62, 1.0, au);
  skin = mix(skin, skin * 0.5 + vDetail.rgb * 0.08, belly);
  float diffuse = max(0.0, dot(n, LIGHT));
  vec3 color = skin * (0.42 + 0.74 * diffuse);
  color += vec3(1.0, 0.98, 0.9) * (specular(n, 46.0) * 0.55 + specular(n, 9.0) * 0.1);
  // Cool bounce light from the grass on the dark side.
  float back = max(0.0, dot(vN * u, vec2(0.45, 0.62)));
  color += vec3(0.2, 0.62, 0.56) * back * pow(au, 5.0) * 0.55;

  // Boost: bright waves running to the tail.
  float wave = pow(0.5 + 0.5 * sin(l * 0.75 - uTime * 21.0 * uMotion), 3.0);
  color += (skin * 0.7 + 0.12) * wave * vState.x;
  color *= 1.0 + 0.2 * vState.x;
  // Nectar: molten gold creeping over the scales.
  float melt = smoothstep(0.35, 0.75, valueNoise(vec2(l * 0.8 - uTime * 1.6, a * 1.6 + 9.0)));
  color = mix(color, vec3(1.0, 0.74, 0.22) * (0.5 + 0.75 * diffuse + z * 0.2), melt * vMore.x * 0.72);
  // A carried molt: mother-of-pearl along both flanks.
  vec3 pearl = 0.62 + 0.38 * cos(6.2832 * (vec3(0.0, 0.33, 0.67) + l * 0.07 + a * 0.5 + uTime * 0.12));
  color += pearl * vState.z * (0.1 + pow(au, 3.0) * 0.55);
  // Caught in a loop: a green tendril winds around the body.
  float vine = abs(fract(l * 0.24 + a * 0.45) - 0.5) * 4.0;
  float vineA = (1.0 - smoothstep(0.34, 0.44, vine)) * vState.w;
  color = mix(color * mix(1.0, 0.62, vState.w), vec3(0.42, 0.86, 0.3) * (0.4 + diffuse), vineA);

  // Outline, so that coils lying on each other stay apart.
  color = mix(color, vBase.rgb * 0.16, smoothstep(0.84, 0.97, au) * 0.82);

  float alpha = vMore.z;
  float veil = vState.y * (0.42 + 0.16 * sin(l * 0.9 - uTime * 6.0));
  color += vec3(0.75, 0.95, 1.0) * vState.y * (0.1 + 0.4 * pow(au, 4.0));

  // The shed skin: papery, translucent, only its scales left.
  if (vMore.w > 0.0) {
    float paper = 0.5 + 0.5 * triangleWave(l * 0.8);
    color = mix(vec3(0.72, 0.74, 0.62), vec3(0.96, 0.94, 0.82), paper) * (0.5 + 0.5 * diffuse);
    alpha *= 0.34 + 0.4 * pow(au, 3.0);
    contact *= 0.3;
  }

  // Death: burns away from the head to the tail.
  if (vMore.y > 0.0) {
    float burnt = (vMore.y - vD) / (vAccent.a * 6.0);
    float grain = valueNoise(vec2(l * 2.6, a * 3.4)) * 0.75 + valueNoise(vec2(l * 7.0, a * 9.0)) * 0.25;
    float left = grain - burnt;
    if (left < 0.0) discard;
    float rim = 1.0 - smoothstep(0.0, 0.16, left);
    color = mix(color, max(vBase.rgb, vAccent.rgb) * 1.3 + 0.2, rim * step(0.001, burnt));
    contact *= clamp(1.0 - burnt * 2.0, 0.0, 1.0);
  }

  float body = inside * alpha * (1.0 - veil);
  float under = contact * alpha * (1.0 - inside) * (1.0 - vState.y * 0.6);
  outColor = vec4(color * body, body + under);
}
`,Yr=`
in vec2 corner;
in vec4 aPose; // x, y, angle, radius
in vec4 aFace; // look x, look y (head space), blink, fright
in vec4 aMood; // tongue, dead, table row, unused
out vec2 vP;
out vec2 vDir;
flat out vec4 vFace;
flat out vec4 vMood;
${_r}
${K}
void main() {
  readSnake(aMood.z);
  vP = vec2(0.75, 0.0) + corner * vec2(2.35, 1.75);
  vDir = vec2(cos(aPose.z), sin(aPose.z));
  vFace = aFace;
  vMood = aMood;
  vec2 side = vec2(-vDir.y, vDir.x);
  gl_Position = projectWorld(aPose.xy + (vDir * vP.x + side * vP.y) * aPose.w);
}
`,Xr=`
precision highp float;
in vec2 vP;
in vec2 vDir;
flat in vec4 vFace;
flat in vec4 vMood;
flat in vec4 vBase;
flat in vec4 vAccent;
flat in vec4 vDetail;
flat in vec4 vState;
flat in vec4 vMore;
uniform float uTime;
uniform float uMotion;
out vec4 outColor;
${gr}

float smoothUnion(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
/** Broad jaws, a short rounded snout. */
float headShape(vec2 p) {
  float skull = length((p - vec2(-0.12, 0.0)) * vec2(0.94, 0.9)) - 1.06;
  float snout = length((p - vec2(0.72, 0.0)) * vec2(1.0, 0.94)) - 0.74;
  return smoothUnion(skull, snout, 0.42);
}
float segment(vec2 p, vec2 a, vec2 b) {
  vec2 d = b - a;
  return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0.0, 1.0));
}

void main() {
  float px = fwidth(vP.x) * 0.8 + fwidth(vP.y) * 0.2;
  vec4 result = vec4(0.0);

  // Tongue
  float out_ = vMood.x;
  if (out_ > 0.02) {
    float tip = 1.35 + out_ * 1.05;
    float sway = sin(uTime * 26.0) * 0.13 * out_ * uMotion;
    vec2 fork = vec2(tip - 0.34 * out_, sway * 0.5);
    float t = segment(vP, vec2(1.2, 0.0), fork) - 0.075;
    t = min(t, segment(vP, fork, vec2(tip, sway + 0.24 * out_)) - 0.055);
    t = min(t, segment(vP, fork, vec2(tip, sway - 0.24 * out_)) - 0.055);
    float a = 1.0 - smoothstep(-px, px, t);
    result = vec4(vec3(1.0, 0.26, 0.38) * a, a);
  }

  float d = headShape(vP);
  vec2 e = vec2(0.02, 0.0);
  vec2 grad = vec2(headShape(vP + e.xy) - d, headShape(vP + e.yx) - d) / e.x;
  float rise = clamp(-d / 0.85, 0.0, 1.0);
  float z = sqrt(max(0.0, 1.0 - (1.0 - rise) * (1.0 - rise)));
  vec3 local = normalize(vec3(grad * (1.0 - rise), z + 0.05));
  vec3 n = vec3(vDir * local.x + vec2(-vDir.y, vDir.x) * local.y, local.z);

  // Base coat with a crown marking that points to the snout.
  float ay = abs(vP.y);
  vec3 skin = vBase.rgb;
  float mark = ay - (0.4 - 0.34 * smoothstep(-0.9, 0.95, vP.x));
  mark = max(mark, vP.x - 0.8);
  skin = mix(skin, vDetail.rgb, 1.0 - smoothstep(0.05 - px, 0.05 + px, mark));
  skin = mix(skin, vAccent.rgb, 1.0 - smoothstep(-px, px, mark));
  float brow = abs(length(vP - vec2(0.34, sign(vP.y) * 0.56)) - 0.6);
  skin *= 1.0 - 0.2 * (1.0 - smoothstep(0.02, 0.1, brow)) * step(vP.x, 0.5);

  float diffuse = max(0.0, dot(n, LIGHT));
  vec3 color = skin * (0.46 + 0.72 * diffuse);
  color += vec3(1.0, 0.98, 0.9) * (specular(n, 40.0) * 0.5 + specular(n, 8.0) * 0.1);
  float nostril = length((vec2(vP.x, ay) - vec2(1.24, 0.17)) * vec2(1.0, 1.5)) - 0.065;
  color = mix(color, vBase.rgb * 0.12, 1.0 - smoothstep(-px, px, nostril));

  color += (skin * 0.55) * vState.x * (0.6 + 0.4 * sin(uTime * 21.0 * uMotion));
  color = mix(color, vec3(1.0, 0.76, 0.26) * (0.5 + 0.7 * diffuse), vMore.x * 0.45);
  vec3 pearl = 0.62 + 0.38 * cos(6.2832 * (vec3(0.0, 0.33, 0.67) + vP.x * 0.3 + uTime * 0.12));
  color += pearl * vState.z * 0.4 * (1.0 - z);
  color *= mix(1.0, 0.72, vState.w);
  color = mix(color, vBase.rgb * 0.16, smoothstep(-0.13, -0.02, d) * 0.82);
  color += vec3(0.75, 0.95, 1.0) * vState.y * (0.12 + 0.3 * (1.0 - z));

  // Eyes
  float wide = 0.44 + vFace.w * 0.09;
  vec2 q = vec2(vP.x, vP.y) - vec2(0.44, sign(vP.y) * 0.6);
  float eye = length(q) - wide;
  float eyeA = 1.0 - smoothstep(-px, px, eye);
  float socket = 1.0 - smoothstep(0.0, 0.09 + px, eye);
  color = mix(color, vBase.rgb * 0.13, socket);
  vec3 white = vec3(1.0, 0.985, 0.93) * (0.82 + 0.18 * smoothstep(wide, -wide, dot(q, vec2(0.4, 0.4))));
  float pupilR = 0.245 - vFace.w * 0.045;
  vec2 pupilAt = vFace.xy * (wide - pupilR - 0.02);
  float pupil = length(q - pupilAt) - pupilR;
  vec3 ball = mix(white, vec3(0.05, 0.045, 0.09), 1.0 - smoothstep(-px, px, pupil));
  // The glint stays on the moon's side whatever way the head points.
  vec2 moon = vec2(dot(vec2(-0.6, -0.8), vDir), dot(vec2(-0.6, -0.8), vec2(-vDir.y, vDir.x)));
  float glint = length(q - pupilAt - moon * 0.1) - 0.078;
  ball = mix(ball, vec3(1.0), 1.0 - smoothstep(-px, px, glint));
  if (vState.w > 0.05) { // Dizzy spiral
    float r = length(q);
    float swirl = sin(r * 26.0 - atan(q.y, q.x) * sign(vP.y) - uTime * 9.0 * uMotion);
    ball = mix(ball, mix(white, vec3(0.13, 0.1, 0.2), smoothstep(-0.2, 0.2, swirl)), vState.w);
  }
  if (vMood.y > 0.5) { // Crossed out
    float cross_ = min(abs(q.x - q.y), abs(q.x + q.y)) * 0.7071 - 0.06;
    ball = mix(white, vec3(0.1, 0.07, 0.12), 1.0 - smoothstep(-px, px, max(cross_, length(q) - 0.3)));
  }
  // Lids: blinking closes them, a boosting snake frowns.
  float lid = mix(-0.52, 0.52, vFace.z);
  float frown = -0.5 + vState.x * 0.42 - abs(q.y) * 0.0 + (sign(vP.y) * -q.y) * vState.x * 0.75;
  float cover = max(lid, frown) - (vMood.y > 0.5 ? 1.0 : 0.0);
  float lidA = 1.0 - smoothstep(cover - px, cover + px, q.x);
  ball = mix(ball, vBase.rgb * 0.62, lidA);
  color = mix(color, ball, eyeA);

  float shape = max(1.0 - smoothstep(-px, px, d), socket * 0.98);
  float ground = (1.0 - smoothstep(0.0, 0.42, d)) * 0.4;
  float alpha = vMore.z;
  if (vMore.w > 0.0) {
    color = vec3(0.9, 0.88, 0.76) * (0.45 + 0.5 * diffuse);
    alpha *= 0.42;
    ground = 0.0;
  }
  if (vMore.y > 0.0) alpha *= 1.0 - smoothstep(vAccent.a * 1.0, vAccent.a * 6.0, vMore.y);
  float body = shape * alpha * (1.0 - vState.y * 0.35);
  // Head over tongue over contact shadow.
  vec4 head = vec4(color * body, body);
  result = head + result * alpha * (1.0 - head.a);
  result.a += ground * alpha * (1.0 - result.a);
  outColor = result;
}
`,Zr=5,Qr=class{texture;data=new Float32Array(1920);constructor(){this.texture=new ne(this.data,Zr,96,xe,he),this.texture.minFilter=_,this.texture.magFilter=_}write(e,t){let{data:n}=this,{base:r,accent:i,detail:a,skin:o}=O(t.skin),s=e*Zr*4,c=(e,t,r,i)=>{n[s]=e,n[s+1]=t,n[s+2]=r,n[s+3]=i,s+=4};c(r[0],r[1],r[2],o.pattern),c(i[0],i[1],i[2],t.r),c(a[0],a[1],a[2],t.length),c(t.boost,t.shield,t.molt,t.tangle),c(t.nectar,t.dissolved,t.alpha,+(t.fate===P.Shed))}commit(){this.texture.needsUpdate=!0}dispose(){this.texture.dispose()}},$r=22e3,ei=1100,ti=class{shadows;bodies;heads;table=new Qr;spine=new zt(ei);ribbon=new Rr($r,ei);buffer;geometry=new me;constructor(e,t){let n={...e,uSnakes:{value:this.table.texture}};this.buffer=new oe(this.ribbon.data,8),this.buffer.setUsage(fe),this.geometry.setAttribute(`aSpine`,new pe(this.buffer,4,0)),this.geometry.setAttribute(`aSkin`,new pe(this.buffer,4,4));let r=new Uint32Array(131994);for(let e=0;e<21999;e+=1){let t=e*2;r.set([t,t+1,t+2,t+2,t+1,t+3],e*6)}this.geometry.setIndex(new ye(r,1)),this.geometry.setDrawRange(0,0),this.shadows=new v(this.geometry,H({vertexShader:Wr,fragmentShader:Gr,uniforms:n})),this.bodies=new v(this.geometry,H({vertexShader:qr,fragmentShader:Jr,uniforms:n})),this.shadows.renderOrder=t.shadow,this.bodies.renderOrder=t.body,this.shadows.frustumCulled=!1,this.bodies.frustumCulled=!1,this.heads=new sr({vertexShader:Yr,fragmentShader:Xr,uniforms:n,layout:[[`aPose`,4],[`aFace`,4],[`aMood`,4]],capacity:96,order:t.body+.1})}update(e,t,n){let{ribbon:r,spine:i,table:a}=this;r.clear();let o=Math.max(0,e.length-96),s=0;for(let c=o;c<e.length;c+=1){let o=e[c];!o.shown||o.alpha<=.004||(a.write(s,o),i.build(o,t),r.add(o,i,s,n),this.writeHead(s,o),s+=1)}a.commit(),this.heads.commit(s),this.geometry.setDrawRange(0,Math.max(0,r.pairs-1)*6),r.pairs>0&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,r.pairs*2*8),this.buffer.needsUpdate=!0),this.shadows.visible=r.pairs>0,this.bodies.visible=r.pairs>0}writeHead(e,t){let{data:n,stride:r}=this.heads,i=e*r,a=t.look-t.angle;n[i]=t.x,n[i+1]=t.y,n[i+2]=t.angle+Math.max(-.35,Math.min(.35,Math.sin(a)*.32)),n[i+3]=t.r,n[i+4]=Math.cos(a),n[i+5]=Math.sin(a),n[i+6]=t.blink,n[i+7]=t.fright,n[i+8]=t.fate===P.Living?t.tongue:0,n[i+9]=+(t.fate===P.Dying),n[i+10]=e,n[i+11]=0}dispose(){this.geometry.dispose(),this.shadows.material.dispose(),this.bodies.material.dispose(),this.heads.dispose(),this.table.dispose()}},ni=900,ri=512,ii=64,ai={high:2,low:1},oi=20,q={Garden:0,Shadows:1,Food:2,Items:3,Loops:4,Bodies:5,Flights:6,Hint:7,Particles:8,Labels:9},si=[[`aShape`,4],[`aTint`,4]],ci=class{canvas;stats=new Un;gl;scene=new be;camera=new ve(-1,1,-1,1,-1,1);shared={uTime:{value:0},uZoom:{value:1},uMotion:{value:1}};garden;hint;snakes;loops;items;flights;particles;labels;box={x:0,y:0,halfWidth:1,halfHeight:1};food;foodSource=null;governor=new qn;quality=`high`;width=1;height=1;hintAlpha=0;constructor(e){this.canvas=e,this.gl=new ge({canvas:e,antialias:!1,alpha:!1,depth:!1,powerPreference:`high-performance`}),this.gl.setClearColor(463631,1),this.garden=new v(cr(),H({vertexShader:Vr,fragmentShader:Hr,uniforms:{uTime:this.shared.uTime,uMotion:this.shared.uMotion,uView:{value:[0,0,1,1]},uRadius:{value:3e3},uDanger:{value:0},uGround:{value:nr()},uUndergrowth:{value:rr()},uHedge:{value:ir()}}})),this.garden.renderOrder=q.Garden,this.food=this.createLayer(zr,Br,si,1,q.Food),this.flights=this.createLayer(zr,Br,si,ri,q.Flights),this.items=this.createLayer(Sr,Cr,[[`aItem`,4],[`aKind`,1]],ii,q.Items),this.particles=this.createLayer(br,xr,[[`aShape`,4],[`aColor`,4],[`aKind`,2]],ni,q.Particles),this.snakes=new ti(this.shared,{shadow:q.Shadows,body:q.Bodies}),this.loops=new Fr(this.shared,q.Loops),this.labels=new jr(q.Labels),this.hint=new v(cr(),H({vertexShader:Er,fragmentShader:Dr,uniforms:{uTime:this.shared.uTime,uEnds:{value:[0,0,1,1]},uWidth:{value:3},uAlpha:{value:0},uColor:{value:St}}})),this.hint.renderOrder=q.Hint;for(let e of[this.garden,this.hint])e.frustumCulled=!1;this.scene.add(this.garden,this.hint,this.snakes.shadows,this.snakes.bodies,this.snakes.heads.mesh,this.loops.group,this.labels.layer.mesh),this.applyQuality()}createLayer(e,t,n,r,i){let a=new sr({vertexShader:e,fragmentShader:t,uniforms:{...this.shared},layout:n,capacity:r,order:i});return this.scene.add(a.mesh),a}get info(){let{render:e,memory:t}=this.gl.info;return{calls:e.calls,triangles:e.triangles,geometries:t.geometries,textures:t.textures}}get pixelRatio(){return this.gl.getPixelRatio()}setQuality(e){e!==this.quality&&(this.quality=e,this.governor.reset(),this.applyQuality())}applyQuality(){let{material:e}=this.garden;e.defines=this.quality===`high`?{RICH_GARDEN:1}:{},e.needsUpdate=!0,this.applySize()}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.applySize()}applySize(){let e=Math.min(window.devicePixelRatio||1,ai[this.quality]);this.gl.setPixelRatio(Math.max(.5,e*this.governor.scale)),this.gl.setSize(this.width,this.height,!1)}render(e,t,n,r,i){this.stats.push(r),this.governor.push(r)&&this.applySize(),this.shared.uTime.value=n/1e3,this.shared.uZoom.value=t.zoom*this.pixelRatio,this.shared.uMotion.value=+!i.reducedMotion,this.aimCamera(t.x,t.y,t.width/2/t.zoom,t.height/2/t.zoom);let{box:a}=this,{uniforms:o}=this.garden.material,s=o.uView.value;s[0]=a.x,s[1]=a.y,s[2]=a.halfWidth,s[3]=a.halfHeight,o.uRadius.value=e.arenaRadius,o.uDanger.value+=(e.edgeDanger-o.uDanger.value)*.1,this.updateFood(e.food),this.updateItems(e),this.updateEffects(e),this.snakes.update(e.snakes,e.pointSpacing,a),this.loops.update(e.loops),this.updateHint(e,t,r),this.labels.update(e.snakes,t,i.labels),this.gl.render(this.scene,this.camera)}aimCamera(e,t,n,r){let{camera:i,box:a}=this;a.x=e,a.y=t,a.halfWidth=n,a.halfHeight=r,i.left=-n,i.right=n,i.top=-r,i.bottom=r,i.position.set(e,t,0),i.updateProjectionMatrix()}updateFood(e){if(e!==this.foodSource){this.foodSource=e;let t=e.data.length/8;t>this.food.capacity&&(this.scene.remove(this.food.mesh),this.food.dispose(),this.food=this.createLayer(zr,Br,si,t,q.Food)),e.touchAll()}let t=Math.min(e.dirtyTo+1,e.count);if(e.dirtyFrom<t){let n=e.dirtyFrom*8;this.food.data.set(e.data.subarray(n,t*8),n),this.food.upload(e.dirtyFrom,t)}e.markClean(),this.food.setCount(e.count)}updateItems(e){let{data:t,stride:n}=this.items,r=Math.min(e.items.length,ii);for(let i=0;i<r;i+=1){let r=e.items[i],a=i*n;t[a]=r.x,t[a+1]=r.y,t[a+2]=oi,t[a+3]=r.ageSec,t[a+4]=r.kind}this.items.commit(r)}updateEffects(e){let{effects:t}=e,n=Math.min(t.count,ni);this.particles.data.set(t.data.subarray(0,n*10)),this.particles.commit(n);let r=Math.min(t.flightCount,ri);this.flights.data.set(t.flightData.subarray(0,r*8)),this.flights.commit(r)}updateHint(e,t,n){let{loopHint:r}=e,i=e.snakes.find(e=>e.own),a=r.visible&&i?.35+r.closeness*.55:0;if(this.hintAlpha+=(a-this.hintAlpha)*Math.min(1,n/90),this.hint.visible=this.hintAlpha>.02&&i!==void 0,!this.hint.visible||!i)return;let{uniforms:o}=this.hint.material,s=o.uEnds.value;s[0]=i.x+Math.cos(i.angle)*i.r*1.4,s[1]=i.y+Math.sin(i.angle)*i.r*1.4,s[2]=r.x,s[3]=r.y,o.uWidth.value=3/t.zoom,o.uAlpha.value=this.hintAlpha}portraits(e,t,n,r){let i=Math.ceil(e.length/n),a=Math.round(r.width*r.pixels),o=Math.round(r.height*r.pixels),s=a*n,c=o*i,l=new te(s,c,{depthBuffer:!1,minFilter:ue}),u=this.scene.children.map(e=>e.visible);this.aimCamera(r.width*n/2,r.height*i/2,r.width*n/2,r.height*i/2),this.shared.uTime.value=0,this.shared.uMotion.value=0,this.snakes.update(e,t,this.box);let{shadows:d,bodies:f,heads:p}=this.snakes;for(let e of this.scene.children)e.visible=e===d||e===f||e===p.mesh;this.gl.setRenderTarget(l),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(this.scene,this.camera);let m=new Uint8Array(s*c*4);return this.gl.readRenderTargetPixels(l,0,0,s,c,m),this.gl.setRenderTarget(null),this.gl.setClearColor(463631,1),l.dispose(),this.scene.children.forEach((e,t)=>e.visible=u[t]),e.map((e,t)=>{let r=document.createElement(`canvas`);r.width=a,r.height=o;let i=r.getContext(`2d`);if(!i)return r;let l=i.createImageData(a,o),u=t%n*a,d=Math.floor(t/n)*o;for(let e=0;e<o;e+=1)for(let t=0;t<a;t+=1){let n=((c-1-d-e)*s+u+t)*4,r=(e*a+t)*4,i=m[n+3],o=i>0?255/i:0;l.data[r]=m[n]*o,l.data[r+1]=m[n+1]*o,l.data[r+2]=m[n+2]*o,l.data[r+3]=i}return i.putImageData(l,0,0),r})}warmUp(){this.scene.traverse(e=>e.visible=!0),this.gl.compile(this.scene,this.camera)}};function li(e,t,n){try{let r=t.safeParse(JSON.parse(localStorage.getItem(e)??`null`));return r.success?r.data:n}catch{return n}}function ui(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var di=`schlange.best`,fi=r({mass:n().min(0)});function pi(){return li(di,fi,{mass:0}).mass}function mi(e){let t=pi();return e>t&&ui(di,{mass:e}),{bestMass:Math.max(t,e),isRecord:t>0&&e>t}}var hi=`schlange.tutorial-done`;function gi(){return li(hi,t(),!1)}function _i(){ui(hi,!0)}var vi=`schlange.settings`,yi=r({nickname:s().max(32).catch(``),skin:n().int().min(0).max(C.length-1).catch(0),volume:n().min(0).max(1).catch(.6),muted:t().catch(!1),ambience:n().min(0).max(1).catch(.6),quality:e([`high`,`low`]).catch(`high`),showNames:t().catch(!0),showPing:t().catch(!1),leftHanded:t().catch(!1),reducedMotion:t().nullable().catch(null)});function bi(e){let t={};try{t=JSON.parse(e??`{}`)}catch{}let n=yi.safeParse(t);return n.success?n.data:yi.parse({})}function xi(){try{return localStorage.getItem(vi)}catch{return null}}var J=Dn(()=>bi(xi()));J.subscribe(e=>ui(vi,e));function Si(){return J.getState().reducedMotion??window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Ci=4,wi=3,Ti=.7,Ei={steer:14,boost:16,loop:40},Di=class{done;step=`steer`;shownSec=0;turned=0;boostedSec=0;constructor(e){this.done=e}update(e){return this.done?null:(this.turned+=Math.abs(e.turned),e.boosting&&(this.boostedSec+=e.dtSec),e.loopsClosed>0?(this.done=!0,null):this.step===`steer`||(this.step===`boost`?e.canBoost:e.length>=e.loopLength)?(this.shownSec+=e.dtSec,(this.step===`steer`?this.turned>Ci&&this.shownSec>wi:this.step===`boost`&&this.boostedSec>Ti)||this.shownSec>Ei[this.step]?(this.shownSec=0,this.step===`steer`?this.step=`boost`:this.step===`boost`?this.step=`loop`:this.done=!0,null):this.step):null)}},Oi=4,ki=5200,Ai=class{entries=[];nextId=1;push(e,t,n){let r=ji(e,t);if(!r)return;let i=[...this.entries.filter(e=>e.kind!==`leader`||r.kind!==`leader`),{...r,id:this.nextId,until:n+ki}];if(this.nextId+=1,i.length>Oi){let e=i.findIndex(e=>!e.own);i.splice(Math.max(0,e),1)}this.entries=i}expire(e){this.entries.some(t=>t.until<=e)&&(this.entries=this.entries.filter(t=>t.until>e))}clear(){this.entries=[]}};function ji(e,t){switch(e.type){case`kill`:{if(e.victimId===t)return null;let n=e.killerId===t;return{kind:`kill`,text:n?`You stopped ${e.victimName}`:`${e.killerName} stopped ${e.victimName}`,own:n}}case`goldSpawned`:return{kind:`gold`,text:`A golden apple has ripened`,own:!0};case`goldEaten`:{let n=e.playerId===t;return{kind:`gold`,text:`${n?`You`:e.name} ate the golden apple`,own:n}}case`newLeader`:{let n=e.playerId===t;return{kind:`leader`,text:n?`You wear the crown`:`${e.name} wears the crown`,own:n}}}}var Mi={alive:!1,mass:0,rank:0,playerCount:0,kills:0,leaderboard:[],canBoost:!1,tangled:!1,boostMinMass:0,powerUps:[],feed:[],headline:null,hint:null,death:null},Y=Dn(()=>Mi);function X(e){let t=document.getElementById(e);if(!t)throw Error(`Missing element #${e}`);return t}function Z(e,t){e.textContent!==t&&(e.textContent=t)}function Ni(e){e.open||e.showModal()}function Pi(){return document.querySelector(`dialog[open]`)!==null}var Fi=new Intl.NumberFormat(`en-US`,{maximumFractionDigits:0});function Q(e){return Fi.format(Math.floor(e))}function Ii(e){let t=Math.max(0,Math.floor(e/1e3)),n=Math.floor(t/60),r=`${t%60}`.padStart(2,`0`);return n<60?`${n}:${r}`:`${Math.floor(n/60)}:${`${n%60}`.padStart(2,`0`)}:${r}`}function Li(e){return`${e}${e%100>=11&&e%100<=13?`th`:[`th`,`st`,`nd`,`rd`][e%10]??`th`}`}var Ri=4,zi={width:190,height:124,pixels:1};function Bi(e){let t=fn(Ri,zi.width,zi.height);return e.portraits(t,Oe.pointSpacing,Ri,zi)}function Vi(e){let t=document.createElement(`canvas`);return t.width=e.width,t.height=e.height,t.getContext(`2d`)?.drawImage(e,0,0),t.setAttribute(`aria-hidden`,`true`),t}function Hi(e,t){let n=C.map((n,r)=>{let i=document.createElement(`label`);i.title=n.name;let a=document.createElement(`input`);a.type=`radio`,a.name=`${e.id}-choice`,a.value=String(r),a.setAttribute(`aria-label`,n.name);let o=document.createElement(`span`);return o.append(Vi(t[r])),i.append(a,o),e.append(i),a.addEventListener(`change`,()=>J.setState({skin:r})),a}),r=()=>{let{skin:e}=J.getState(),t=n[e];t&&!t.checked&&(t.checked=!0);let r=C[e];r&&(document.body.style.setProperty(`--skin-base`,D(r.base)),document.body.style.setProperty(`--skin-accent`,D(r.accent)),document.body.style.setProperty(`--skin-detail`,D(r.detail)))};J.subscribe(r),r()}function Ui(e){let t=e.querySelector(`input:checked`)?.parentElement;t&&(e.scrollLeft=t.offsetLeft-(e.clientWidth-t.offsetWidth)/2)}var Wi=600,Gi=900;function Ki(e){return e.cause===`wall`?`The thorns got you`:e.killerName?`You ran into ${e.killerName}`:`You ran into another snake`}function qi(e,t){let n=X(`death`),r=X(`pause`),i=X(`reconnect`),a=X(`settings`),o=X(`play-again`),s=0;for(let e of[n,i])e.addEventListener(`cancel`,e=>e.preventDefault()),e.addEventListener(`close`,()=>queueMicrotask(f));let c=()=>{performance.now()-s>=Wi&&e.respawn()};o.addEventListener(`click`,c),n.addEventListener(`keydown`,e=>{e.code!==`Space`&&e.code!==`Enter`||e.target instanceof HTMLButtonElement&&e.target!==o||(e.preventDefault(),e.repeat||c())});for(let t of[`death-menu`,`pause-leave`,`reconnect-leave`])X(t).addEventListener(`click`,e.leave);X(`resume`).addEventListener(`click`,()=>r.close()),X(`pause-settings`).addEventListener(`click`,e.openSettings);let l,u,d=()=>{let e=Y.getState().death;if(!e||n.open)return;r.close(),a.close(),Z(X(`death-title`),Ki(e));let c=e.cause===`snake`?t[e.killerSkin]:void 0;X(`death-killer`).replaceChildren(...c?[Vi(c)]:[]),X(`death-killer`).hidden=!c,Z(X(`death-mass`),Q(e.peakMass)),X(`death-record`).hidden=!e.isRecord,Z(X(`death-best`),Q(e.bestMass)),Z(X(`death-rank`),`${Li(e.rank)} of ${e.playerCount}`),Z(X(`death-time`),Ii(e.survivedMs)),Z(X(`death-kills`),Q(e.kills)),Z(X(`death-loop`),e.loops>0?`${Q(e.bestLoop)} food`:`None closed`),s=performance.now(),n.dataset.guarded=`true`,Ni(n),X(`death-title`).focus(),Ui(X(`death-skins`)),clearTimeout(l),l=setTimeout(()=>{n.dataset.guarded=`false`,n.open&&!i.open&&o.focus({preventScroll:!0})},Wi)};function f(){let{phase:e,status:t}=L.getState(),a=e===`game`;a&&Y.getState().death!==null?n.open||(u??=setTimeout(()=>{u=void 0,d()},Gi)):(clearTimeout(u),u=void 0,n.close()),a&&t===`reconnecting`?Ni(i):i.close(),a||r.close()}return L.subscribe(f),Y.subscribe((e,t)=>{e.death!==t.death&&f()}),{openPause:()=>Ni(r)}}var Ji=54,Yi=class{root=X(`gold-arrow`);needle=X(`gold-arrow-needle`);update(e,t){let n=t.width/2,r=t.height/2,i=e?(e.x-t.x)*t.zoom:0,a=e?(e.y-t.y)*t.zoom:0,o=e!==void 0&&(Math.abs(i)>n||Math.abs(a)>r);if(this.root.hidden===o&&(this.root.hidden=!o),!o)return;let s=Math.min((n-Ji)/Math.max(1,Math.abs(i)),(r-Ji)/Math.max(1,Math.abs(a))),c=n+i*s,l=r+a*s;this.root.style.transform=`translate(${c.toFixed(1)}px, ${l.toFixed(1)}px)`,this.needle.style.transform=`rotate(${Math.atan2(a,i).toFixed(3)}rad)`}},Xi=`http://www.w3.org/2000/svg`;function Zi(){let e=document.createElementNS(Xi,`svg`);e.setAttribute(`class`,`bot-icon`),e.setAttribute(`role`,`img`),e.setAttribute(`aria-label`,`Bot`);let t=document.createElementNS(Xi,`use`);return t.setAttribute(`href`,`#icon-bot`),e.append(t),e}var Qi=class{root=X(`leaderboard`);list=X(`leaderboard-list`);toggle=X(`leaderboard-toggle`);rows=[];constructor(){this.setCollapsed(window.matchMedia(`(max-width: 820px), (max-height: 520px)`).matches),this.toggle.addEventListener(`click`,()=>{this.setCollapsed(this.root.dataset.collapsed!==`true`)}),this.toggle.addEventListener(`pointerup`,()=>this.toggle.blur())}setCollapsed(e){this.root.dataset.collapsed=String(e),this.toggle.setAttribute(`aria-expanded`,String(!e))}addRow(){let e=document.createElement(`li`);e.dataset.testid=`leaderboard-row`;let[t,n,r,i]=[`rank`,`skin`,`name`,`mass`].map(e=>{let t=document.createElement(`span`);return t.className=e,t}),a=Zi(),o=document.createElement(`span`);o.className=`who`,o.append(r,a),e.append(t,n,o,i),this.list.append(e),this.rows.push({item:e,rank:t,skin:n,name:r,bot:a,mass:i})}update(e){for(;this.rows.length>e.length;)this.rows.pop().item.remove();for(;this.rows.length<e.length;)this.addRow();e.forEach((e,t)=>{let n=this.rows[t];Z(n.rank,String(e.rank)),Z(n.name,e.name),Z(n.mass,Q(e.mass));let{base:r,accent:i}=O(e.skin).skin,a=`${D(r)}/${D(i)}`;n.skin.dataset.colors!==a&&(n.skin.dataset.colors=a,n.skin.style.background=`linear-gradient(90deg, ${D(r)} 62%, ${D(i)} 62%)`),n.bot.style.display=e.isBot?``:`none`,n.item.dataset.own=String(e.isOwn),n.item.dataset.apart=String(e.rank>t+1),e.isOwn?n.item.setAttribute(`aria-current`,`true`):n.item.removeAttribute(`aria-current`)})}},$i=1500,ea={steer:{mouse:`Move the mouse to steer. Eat the glowing berries.`,touch:`Drag anywhere to steer. Eat the glowing berries.`},boost:{mouse:`Hold the mouse button or Space to boost. It costs mass.`,touch:`Hold the boost button to speed up. It costs mass.`},loop:{mouse:`Circle around food and touch your own tail: Schlinge!`,touch:`Circle around food and touch your own tail: Schlinge!`}};function ta(e){let t=X(`hud`),n=X(`hud-mass`),r=X(`hud-rank`),i=X(`hud-kills`),a=X(`boost-button`),o=X(`boost-need`),s=new Qi,c=na(),l=X(`hint`),u=X(`feed`);X(`pause-button`).addEventListener(`click`,e);let d=(e,t)=>{Z(n,Q(e.mass)),Z(r,e.rank>0?`${Li(e.rank)} of ${e.playerCount}`:`-`),Z(i,Q(e.kills)),a.setAttribute(`aria-disabled`,String(!e.canBoost&&e.alive)),Z(o,e.canBoost||!e.alive?``:e.tangled?`Tangled`:`Above ${Q(e.boostMinMass)} mass`),e.leaderboard!==t?.leaderboard&&s.update(e.leaderboard),e.feed!==t?.feed&&ra(u,e.feed),e.headline&&e.headline!==t?.headline&&c(e.headline.title,e.headline.detail),aa(e.powerUps);let d=e.hint?ea[e.hint][document.body.dataset.input===`touch`?`touch`:`mouse`]:``;e.hint!==t?.hint&&(Z(l,d),l.hidden=d===``)};Y.subscribe(d),d(Y.getState());let f=()=>{t.hidden=L.getState().phase!==`game`};L.subscribe(f),f()}function na(){let e=X(`headline`),t=X(`headline-title`),n=X(`headline-detail`),r;return(i,a)=>{Z(t,i),Z(n,a),e.hidden=!1;for(let t of e.getAnimations())t.cancel(),t.play();clearTimeout(r),r=setTimeout(()=>e.hidden=!0,$i)}}function ra(e,t){let n=new Map;for(let t of e.children)n.set(t.dataset.id??``,t);let r=t.map(e=>{let t=n.get(String(e.id));if(t)return t;let r=document.createElement(`li`);return r.dataset.id=String(e.id),r.dataset.kind=e.kind,r.dataset.own=String(e.own),r.textContent=e.text,r});e.replaceChildren(...r)}var ia=[`magnet`,`nectar`,`molt`];function aa(e){for(let t of ia){let n=X(`power-${t}`),r=e.find(e=>e.kind===t);n.hidden!==!r&&(n.hidden=!r),r&&(n.style.setProperty(`--left`,(r.left??1).toFixed(3)),n.dataset.ending=String(r.left!==null&&r.left<.25))}}function oa(e){let t=X(`menu`),n=X(`join-form`),r=X(`nickname`),i=X(`play`),a=X(`play-label`),o=X(`menu-error`),s=X(`menu-best`),c=Ke(Math.random);r.placeholder=c,r.value=J.getState().nickname;let l=()=>{if(i.disabled)return;let t=Ue(r.value);r.value=t,J.setState({nickname:t}),r.blur(),e.play(t||c)};n.addEventListener(`submit`,e=>{e.preventDefault(),l()}),X(`retry`).addEventListener(`click`,l),X(`open-settings`).addEventListener(`click`,e.openSettings);let u=()=>{Z(X(`skin-name`),C[J.getState().skin]?.name??``)};J.subscribe(u),u();let d=()=>{let e=pi();s.hidden=e===0,Z(X(`menu-best-mass`),Q(e)),requestAnimationFrame(()=>Ui(X(`menu-skins`)))};d();let f=L.getState().phase,p=()=>{let e=L.getState();document.body.dataset.phase=e.phase;let n=e.status===`connecting`;i.disabled=n,Z(a,n?e.resuming?`Rejoining`:`Joining`:`Play`),o.hidden=e.error===null,e.error&&(Z(X(`menu-error-title`),`${e.error.title}.`),Z(X(`menu-error-detail`),e.error.detail)),e.phase===`menu`&&f===`game`&&(d(),requestAnimationFrame(()=>{t.contains(document.activeElement)||i.focus({preventScroll:!0})})),f=e.phase};L.subscribe(p),p()}var sa=260,ca=128,la=class{head={x:0,y:0,angle:0,speed:0};arc=0;view={x:0,y:0,angle:0,speed:0,arc:0,pathArc:0};offsetX=0;offsetY=0;offsetArc=0;lastError=0;ackSeq=0;teleported=!1;config;tickSec;pending=[];condition={mass:1,tangled:!1,nectar:!1};body=null;fresh=!0;nextSeq=1;previewSec=0;previewAngle=0;previewBoost=!1;constructor(e,t){this.config=e,this.tickSec=1/t}get pendingCount(){return this.pending.length}reset(){this.pending.length=0,this.nextSeq=1,this.ackSeq=0}attach(e){this.body=e,this.pending.length=0,this.previewSec=0,this.snap()}snap(){this.fresh=!0,this.offsetX=0,this.offsetY=0,this.offsetArc=0,this.lastError=0}advance(e,t){let n=this.nextSeq;this.nextSeq+=1;let r=this.pending.length>=ca?this.pending.shift():{seq:n,angle:e,boost:t};return r.seq=n,r.angle=e,r.boost=t,this.pending.push(r),this.step(e,t),n}step(e,t){let{head:n,condition:r,config:i,body:a}=this,o=t&&qe(r.mass,r.tangled,r.nectar,i),s=n.x,c=n.y;if(Ye(n,{angle:e,boost:o},r.mass,this.tickSec,i),o&&!r.nectar){let e=i.boostBurnFlat+i.boostBurnShare*r.mass;r.mass=Math.max(i.boostMinMass,r.mass-e*this.tickSec)}let l=Math.hypot(n.x-s,n.y-c),u=this.arc;if(this.arc+=l,a&&l!==0)for(let e=(a.tip+1)*i.pointSpacing;e<=this.arc;e+=i.pointSpacing){let t=Math.max(0,(e-u)/l);a.lay(s+(n.x-s)*t,c+(n.y-c)*t)}}reconcile(e,t,n){let{body:r,head:i,view:a}=this;if(!r)return;for(this.ackSeq=t;this.pending.length>0&&this.pending[0].seq<=t;)this.pending.shift();let{fresh:o,offsetX:s,offsetY:c,offsetArc:l}=this;this.fresh=!1;let u=a.x-this.offsetX,d=a.y-this.offsetY,f=a.arc-this.offsetArc;Object.assign(i,e),Object.assign(this.condition,n),r.dropTentative(),this.arc=r.confirmed*this.config.pointSpacing+(r.confirmed>0?Math.hypot(e.x-r.x(r.confirmed),e.y-r.y(r.confirmed)):0);for(let e of this.pending)this.step(e.angle,e.boost);this.offsetX=0,this.offsetY=0,this.offsetArc=0,this.preview(),this.teleported=o,this.lastError=o?0:Math.hypot(u-a.x,d-a.y),o||(this.lastError>sa?this.teleported=!0:(this.offsetX=s+u-a.x,this.offsetY=c+d-a.y,this.offsetArc=l+f-a.arc,this.preview()))}updateView(e,t,n,r){let i=Math.exp(-9*t);this.offsetX*=i,this.offsetY*=i,this.offsetArc*=i,this.previewSec=e,this.previewAngle=n,this.previewBoost=r,this.preview()}ghost={x:0,y:0,angle:0,speed:0};preview(){let{ghost:e,head:t,view:n,condition:r,config:i}=this;e.x=t.x,e.y=t.y,e.angle=t.angle,e.speed=t.speed;let a=this.previewBoost&&qe(r.mass,r.tangled,r.nectar,i);this.previewSec>0&&Ye(e,{angle:this.previewAngle,boost:a},r.mass,this.previewSec,i),n.x=e.x+this.offsetX,n.y=e.y+this.offsetY,n.angle=e.angle,n.speed=e.speed,n.pathArc=this.arc+e.speed*this.previewSec,n.arc=n.pathArc+this.offsetArc}},ua=1,da=.12,fa=170,pa=300,ma={[x.Magnet]:Ct,[x.Nectar]:xt,[x.Molt]:[.75,.9,1],[x.GoldenApple]:xt},ha={[x.Magnet]:`magnet`,[x.Nectar]:`nectar`,[x.Molt]:`molt`},ga=class{config;predictor;food;effects=new Dt;snakes=[];items=[];loops=[];loopHint={visible:!1,x:0,y:0,closeness:0};powerUps;tickMs;ownId;leader={id:0,x:0,y:0};focus={x:0,y:0,vx:0,vy:0,mass:0};tick=0;own=null;ownMass=0;edgeDanger=0;clock;roster;events;byId=new Map;removed=new Float32Array(8);sampled={x:0,y:0,angle:0,mass:0,arc:0};spine;scanIn=0;loopReadyIn=0;constructor(e,t,n){this.config=e.gameplay,this.tickMs=1e3/e.simulationHz,this.ownId=e.playerId,this.predictor=new la(this.config,e.simulationHz),this.clock=new Kt(e.simulationHz,e.interpolationDelayMs),this.food=new wt(this.config.foodCount+this.config.dropCount),this.powerUps=new rt(this.config),this.spine=new zt(Math.ceil(this.config.maxLength/this.config.pointSpacing)+8),this.roster=t,this.events=n,this.focus.mass=this.config.startMass}get alive(){return this.own!==null}get viewTick(){return Math.max(0,this.clock.shownTick)}get arenaRadius(){return this.config.arenaRadius}get pointSpacing(){return this.config.pointSpacing}get magnetReach(){return this.config.magnetReach}applySnapshot(e,t,n){this.clock.onSnapshot(e.tick,t);let r=this.clock.timeOf(e.tick);this.tick=e.tick,this.leader.id=e.leaderId,this.leader.x=e.leaderX,this.leader.y=e.leaderY,e.reset&&this.food.clear();for(let t of e.molts)this.applyMolt(t.snakeId,n);for(let t of e.snakes)this.applySnake(t,r);e.reset&&this.dropMissing(e.snakes),this.applyOwn(e,t,n);for(let t of e.loops)this.applyLoop(t,n);this.applyFood(e,t,n),this.applyItems(e,t,n);for(let{id:t,reason:n}of e.gone){let e=this.byId.get(t);e&&(e.endsAt=r,e.endsBy=n===Xe.Died?P.Dying:P.Fading)}n||this.dropEnded()}applyMolt(e,t){let n=this.byId.get(e);n&&(n.shown&&t&&(this.snakes.push(n.remains(P.Shed)),this.effects.burst(n.x,n.y,n.r*1.6,St,22,k.Petal),this.effects.ring(n.x,n.y,n.r*3,St,.7)),n.restart(),n===this.own&&(this.predictor.snap(),this.events.molted()))}applySnake(e,t){let{config:n,sampled:r}=this,i=(e.flags&T.Full)!==0,a=this.byId.get(e.id);a&&a.endsAt!==0&&(this.finish(a),a=void 0),a||(a=new $t(e.id,e.id===this.ownId,e.mass,n),this.byId.set(e.id,a),this.snakes.push(a)),a.flags=e.flags,a.body.apply(e.points,e.pointSeq,i);let{body:o}=a;r.x=e.x,r.y=e.y,r.angle=e.angle,r.mass=e.mass,r.arc=e.pointSeq*n.pointSpacing+(o.confirmed>=o.first?Math.hypot(e.x-o.x(o.confirmed),e.y-o.y(o.confirmed)):0),a.own?this.ownMass=e.mass:a.track.push(t,r)}dropMissing(e){for(let t of this.byId.values())e.some(e=>e.id===t.id)||this.finish(t)}applyOwn(e,t,n){let r=this.byId.get(this.ownId)??null,{predictor:i,powerUps:a}=this;if(!e.own||!r){this.own&&(this.own.endsBy=P.Dying,this.finish(this.own),this.own=null,this.powerUps.clear(),this.loopHint.visible=!1,this.edgeDanger=0,i.attach(null));return}this.own!==r&&(this.own=r,r.alpha=0,i.attach(r.body));let o=r.has(T.Tangled);o&&r.tangle<.05&&n&&this.events.tangled(),i.reconcile(e.own,e.ackSeq,{mass:this.ownMass,tangled:o,nectar:r.has(T.Nectar)}),r.shown=!0;let s=[[`magnet`,T.Magnet],[`nectar`,T.Nectar],[`molt`,T.Molt]];for(let[e,n]of s)a.set(e,r.has(n),t)&&this.events.powerUp(e)}applyLoop(e,t){let n=this.byId.get(e.snakeId);if(!n||!t)return;n.own&&(this.loopReadyIn=this.config.loopCooldownMs/1e3);let{body:r}=n,i=Math.max(r.first,r.confirmed-e.pointCount+1),a=[],o=0,s=0;for(let e=i;e<=r.confirmed;e+=1)a.push(r.x(e),r.y(e)),o+=r.x(e),s+=r.y(e);let c=a.length/2;if(c<3)return;let l={points:a,centerX:o/c,centerY:s/c,skin:n.skin,t:0};this.loops.push(l);let u=O(n.skin).glow;this.effects.burst(l.centerX,l.centerY,46,u,18,k.Spark);for(let e=0;e<c;e+=4){let t=a[e*2],n=a[e*2+1];this.effects.emit({x:t,y:n,vx:(t-l.centerX)*.5,vy:(n-l.centerY)*.5,size:10,grow:.2,life:.7,color:u,alpha:.7,shape:k.Glow,drag:2})}this.events.loopClosed(e,n.own)}applyFood(e,t,n){let{food:r,removed:i,effects:a}=this;for(let{index:t,eaterId:o,looped:s}of e.foodRemoves){if(!r.remove(t,i)||o===0||!n)continue;let e=this.byId.get(o);if(!e?.shown)continue;let c=s?this.loops.findLast(e=>e.t===0):void 0;c?a.suck(i,e,c.centerX,c.centerY,!0):a.suck(i,e,0,0,!1),e.own&&!s&&this.events.ate(i[7])}let o=e.reset?0:t/1e3;for(let t of e.foodAdds)r.add(t.index,t.x,t.y,t.kind,t.tint,o)}applyItems(e,t,n){let{items:r,own:i}=this,a=r.length===0;for(let a=r.length-1;a>=0;--a){let o=r[a];if(e.items.some(e=>e.id===o.id))continue;r.splice(a,1);let s=ha[o.kind];if(i&&s&&Math.hypot(i.x-o.x,i.y-o.y)<fa&&this.powerUps.renew(s,t),!n)continue;let c=ma[o.kind];this.effects.burst(o.x,o.y,30,c,20,k.Petal),this.effects.ring(o.x,o.y,44,c)}for(let t of e.items)r.some(e=>e.id===t.id)||r.push({...t,ageSec:a?9:0})}update(e,t,n,r,i){let a=this.clock.renderTime(e),{own:o,focus:s,predictor:c}=this;if(o){c.updateView(n,t,r,i);let{view:e}=c;o.x=e.x,o.y=e.y,o.arc=e.arc,o.pathArc=e.pathArc,o.offsetX=c.offsetX,o.offsetY=c.offsetY,o.angle=e.angle,o.animate(t,this.ownMass,r),s.x=o.x,s.y=o.y,s.vx=Math.cos(o.angle)*e.speed,s.vy=Math.sin(o.angle)*e.speed,s.mass=o.mass}else s.vx*=Math.exp(-3*t),s.vy*=Math.exp(-3*t);for(let e=this.snakes.length-1;e>=0;--e){let n=this.snakes[e],r=this.roster.look(n.id);if(n.fate===P.Living)r&&(n.skin=r.skin,n.name=r.name),n.isLeader=n.id===this.leader.id,n.own||this.updateRemote(n,a,t),n.endsAt!==0&&a>=n.endsAt&&this.finish(n);else if(!n.decay(t)){this.snakes.splice(e,1);continue}this.decorate(n,t)}this.sortSnakes();for(let e of this.items)e.ageSec+=t;for(let e=this.loops.length-1;e>=0;--e){let n=this.loops[e];n.t+=t/ua,n.t>=1&&this.loops.splice(e,1)}this.scan(t),this.effects.update(t),this.drawAuras()}updateRemote(e,t,n){if(!e.shown){if(t<e.track.startTime)return;e.shown=!0,e.alpha=0}let{sampled:r,own:i}=this;if(e.track.sample(t,r),e.x=r.x,e.y=r.y,e.angle=r.angle,e.arc=r.arc,e.pathArc=r.arc,e.animate(n,r.mass,null),i){let t=i.x-e.x,n=i.y-e.y;t*t+n*n<pa**2&&(e.look=Math.atan2(n,t))}}decorate(e,t){if(!e.shown||Math.random()>t*60*this.effects.density)return;let{effects:n}=this,{body:r}=e;if(e.fate===P.Dying){let t=Math.floor((e.arc-e.dissolved+e.r*3)/this.pointSpacing);if(t<r.first||t>r.tip)return;let n=O(e.skin);this.scatter(r.x(t),r.y(t),e.r,n.glow,k.Petal,1.1),this.scatter(r.x(t),r.y(t),e.r,n.base,k.Petal,1.1);return}if(e.fate!==P.Living||e.boost<.4&&e.nectar<.4)return;let i=Math.floor((e.pathArc-e.length)/this.pointSpacing)+1,a=Math.max(r.first,i);if(!(a>r.tip)){if(e.boost>.4){let{glow:t}=O(e.skin);n.emit({x:r.x(a),y:r.y(a),vx:0,vy:0,size:e.r*1.5,grow:.2,life:.55,color:t,alpha:.4,shape:k.Glow,drag:0});let i=a+Math.floor(Math.random()*(r.tip-a+1));this.scatter(r.x(i),r.y(i),e.r,t,k.Glow,.5)}if(e.nectar>.4&&Math.random()<.35){let t=a+Math.floor(Math.random()*(r.tip-a+1));this.scatter(r.x(t),r.y(t),e.r,xt,k.Drop,.9)}}}scatter(e,t,n,r,i,a){let o=Math.random()*Math.PI*2;this.effects.emit({x:e+Math.cos(o)*n*.8,y:t+Math.sin(o)*n*.8,vx:Math.cos(o)*n*2.2,vy:Math.sin(o)*n*2.2,size:n*(.3+Math.random()*.25),grow:.3,life:a*(.7+Math.random()*.6),color:r,alpha:.9,shape:i,drag:1.8})}drawAuras(){for(let e of this.snakes)if(e.fate===P.Living&&e.shown&&e.magnet>.02){let{magnetReach:t}=this.config,n=e.magnet*(e.own?.42:.2);this.effects.draw(e.x,e.y,t,Ct,n,k.Field)}}scan(e){let{own:t,config:n,spine:r}=this;if(this.loopReadyIn=Math.max(0,this.loopReadyIn-e),this.scanIn-=e,!t||this.scanIn>0)return;this.scanIn=da;let i=Math.hypot(t.x,t.y);this.edgeDanger=Math.max(0,Math.min(1,1-(n.arenaRadius-i)/420));let a=1/0;for(let e of this.snakes){if(e.own||!e.shown||e.fate!==P.Living)continue;let{body:n}=e,r=Math.max(n.first,Math.floor((e.arc-e.length)/this.pointSpacing));for(let i=r;i<=n.tip;i+=3){let r=Math.hypot(n.x(i)-t.x,n.y(i)-t.y)-e.r-t.r;r<a&&(a=r)}}if(t.danger=Math.max(this.edgeDanger,Math.min(1,Math.max(0,1-a/110))),this.loopReadyIn>0){this.loopHint.visible=!1;return}r.build(t,n.pointSpacing);let o=t.r*3+120;Bt(r,t.angle,o,n.loopMinArea,this.loopHint)}finish(e){if(this.byId.delete(e.id),!e.shown)this.snakes.splice(this.snakes.indexOf(e),1);else if(e.end(e.endsAt===0&&!e.own?P.Fading:e.endsBy),e.fate===P.Dying){let{glow:t}=O(e.skin);this.effects.burst(e.x,e.y,e.r*1.5,t,16,k.Petal),this.effects.ring(e.x,e.y,e.r*2.4,t)}}dropEnded(){for(let e of[...this.snakes])(e.fate!==P.Living||e.endsAt!==0)&&(this.byId.get(e.id)===e&&this.byId.delete(e.id),this.snakes.splice(this.snakes.indexOf(e),1))}sortSnakes(){let{snakes:e}=this,t=e=>e.fate===P.Living?e.mass+1e6:e.mass;for(let n=1;n<e.length;n+=1){let r=e[n],i=t(r),a=n-1;for(;a>=0&&t(e[a])>i;)e[a+1]=e[a],--a;e[a+1]=r}}},_a=132,$=_a/2,va=61,ya=class{context;constructor(){let e=X(`minimap`),t=Math.min(2,window.devicePixelRatio||1);e.width=_a*t,e.height=_a*t,this.context=e.getContext(`2d`),this.context?.scale(t,t)}draw(e){let t=this.context;if(!t)return;let n=va/e.arenaRadius;t.clearRect(0,0,_a,_a),t.beginPath(),t.arc($,$,va,0,Math.PI*2),t.fillStyle=`rgba(8, 26, 20, 0.82)`,t.fill(),t.lineWidth=3,t.strokeStyle=e.edgeDanger>.3?`#ff5a48`:`#a8583a`,t.stroke();for(let r of e.items){let e=r.kind===x.GoldenApple,i=$+r.x*n,a=$+r.y*n;t.beginPath(),t.arc(i,a,e?4.5:1.7,0,Math.PI*2),t.fillStyle=e?`#ffc65c`:`rgba(246, 236, 208, 0.6)`,t.fill(),e&&(t.lineWidth=1.2,t.beginPath(),t.arc(i,a,7,0,Math.PI*2),t.strokeStyle=`rgba(255, 198, 92, 0.7)`,t.stroke())}let{leader:r,own:i}=e;if(r.id!==0&&r.id!==e.ownId&&this.crown(t,$+r.x*n,$+r.y*n),!i)return;let{base:a}=O(i.skin).skin;t.save(),t.translate($+i.x*n,$+i.y*n),t.rotate(i.angle),t.beginPath(),t.moveTo(8,0),t.lineTo(-5,5.4),t.lineTo(-2.6,0),t.lineTo(-5,-5.4),t.closePath(),t.fillStyle=D(a),t.strokeStyle=`#f6ecd0`,t.lineWidth=2.4,t.lineJoin=`round`,t.stroke(),t.fill(),t.restore()}crown(e,t,n){e.beginPath(),e.moveTo(t-5,n+4),e.lineTo(t-6.5,n-3.5),e.lineTo(t-2.6,n-.4),e.lineTo(t,n-5.5),e.lineTo(t+2.6,n-.4),e.lineTo(t+6.5,n-3.5),e.lineTo(t+5,n+4),e.closePath(),e.lineWidth=2.5,e.strokeStyle=`#0a1f18`,e.stroke(),e.fillStyle=`#ffd766`,e.fill()}};function ba(){let e=X(`settings`),t=X(`set-volume`),n=X(`set-ambience`),r={muted:X(`set-muted`),showNames:X(`set-names`),showPing:X(`set-ping`),leftHanded:X(`set-left`),reducedMotion:X(`set-motion`)},i=e.querySelectorAll(`input[name="quality"]`),a=()=>{let e=J.getState();t.value=String(e.volume),n.value=String(e.ambience),r.muted.checked=e.muted,r.showNames.checked=e.showNames,r.showPing.checked=e.showPing,r.leftHanded.checked=e.leftHanded,r.reducedMotion.checked=Si();for(let t of i)t.checked=t.value===e.quality};t.addEventListener(`input`,()=>{J.setState({volume:t.valueAsNumber,muted:!1}),r.muted.checked=!1}),n.addEventListener(`input`,()=>{J.setState({ambience:n.valueAsNumber})});for(let[e,t]of Object.entries(r))t.addEventListener(`change`,()=>J.setState({[e]:t.checked}));for(let e of i)e.addEventListener(`change`,()=>{J.setState({quality:e.value===`low`?`low`:`high`})});return e.addEventListener(`click`,t=>{if(t.target!==e)return;let n=e.getBoundingClientRect();t.clientX>=n.left&&t.clientX<=n.right&&t.clientY>=n.top&&t.clientY<=n.bottom||e.close()}),()=>{a(),Ni(e)}}function xa(e,t){switch(e.status){case`idle`:return`Ready to join`;case`connecting`:return e.resuming?`Rejoining your last game`:`Connecting`;case`connected`:return t&&e.rttMs!==null?`${Math.round(e.rttMs)} ms`:`Connected`;case`reconnecting`:return`Reconnecting`;case`error`:return`Not connected`}}function Sa(){let e=X(`status`),t=()=>{let t=L.getState(),{showPing:n}=J.getState();e.dataset.status=t.status,e.dataset.ping=String(n),Z(e,xa(t,n)),e.setAttribute(`aria-live`,t.status===`connected`?`off`:`polite`)};L.subscribe(t),J.subscribe(t),t()}var Ca=3,wa=100,Ta=1e3,Ea=.055,Da=1.25,Oa=class{net;roster=new Tn;world=null;welcome=null;reducedMotion=!1;deps;feed=new Ai;tutorial=new Di(gi());steer={angle:0,boost:!1};accumulatorMs=0;lastHudMs=0;lastSnapshotMs=0;lastAngle=0;loopsClosed=0;headlineId=0;needsCameraJump=!0;stopped=!1;constructor(e,t,n){this.deps=t,Y.setState(Mi,!0),this.net=new Fn(e,{onWelcome:e=>this.onWelcome(e),onSnapshot:e=>this.onSnapshot(e),onDeath:e=>this.onDeath(e),onNews:e=>this.onNews(e),onState:e=>this.roster.update(e),onRtt:e=>{let t=L.getState().rttMs;L.setState({rttMs:t===null?e:t*.6+e*.4})},onDrop:()=>L.setState({status:`reconnecting`,rttMs:null}),onEnd:e=>{this.stopped=!0,this.deps.sound.setBoosting(!1),n.onEnd(e)}})}onWelcome(e){this.welcome=e,this.world?.ownId===e.playerId?this.world.predictor.reset():(this.world=this.createWorld(e),this.needsCameraJump=!0),this.accumulatorMs=0,Y.setState({boostMinMass:e.gameplay.boostMinMass}),L.setState({phase:`game`,status:`connected`,error:null,resuming:!1})}createWorld(e){let{sound:t,camera:n}=this.deps;return new ga(e,this.roster,{ate:e=>t.food(e===b.Fruit),loopClosed:({foodCount:e,caughtCount:r},i)=>{if(!i){t.distantLoop();return}this.loopsClosed+=1,t.loop(e),this.reducedMotion||n.kick(Ea);let a=r===1?`1 rival tangled`:`${r} rivals tangled`;this.announce(e>0?`Loop ×${e}`:`Loop`,r>0?a:e>0?`Double value`:`Nothing inside`)},powerUp:e=>{t.powerUp(e),e===`magnet`?this.announce(`Magnet`,`Food comes to you`):e===`nectar`?this.announce(`Nectar`,`Boost for free`):this.announce(`Spare skin`,`Survives one crash`)},molted:()=>{t.molt(),this.announce(`Saved`,`You slipped out of your skin`)},tangled:()=>{t.tangled(),this.announce(`Tangled`,`No boost for a moment`)}})}announce(e,t){this.headlineId+=1,Y.setState({headline:{id:this.headlineId,title:e,detail:t}})}onSnapshot(e){let{world:t}=this;if(!t)return;let n;try{n=nt(e,t.arenaRadius)}catch{return}let r=t.alive;this.lastSnapshotMs=performance.now(),t.applySnapshot(n,this.lastSnapshotMs,!document.hidden),t.alive&&t.predictor.teleported&&(this.needsCameraJump=!0),t.alive&&!r?(this.accumulatorMs=0,this.deps.input.forgetHeading(),this.lastAngle=t.predictor.head.angle,Y.setState({alive:!0,death:null,headline:null}),this.deps.sound.spawn()):!t.alive&&r&&(Y.setState({alive:!1,hint:null}),this.deps.sound.setBoosting(!1))}onDeath(e){let{sound:t}=this.deps,n=mi(Math.floor(e.peakMass));Y.setState({alive:!1,hint:null,death:{...e,...n}}),t.setBoosting(!1),t.death(),n.isRecord&&t.record()}onNews(e){let{world:t}=this;if(!t)return;let{sound:n}=this.deps;this.feed.push(e,t.ownId,performance.now()),e.type===`kill`&&e.killerId===t.ownId?n.kill():e.type===`goldSpawned`?n.goldSpawned():e.type===`goldEaten`&&e.playerId===t.ownId?(n.goldEaten(),this.announce(`Golden apple`,`+${Math.floor(t.config.goldMass)} mass`)):e.type===`newLeader`&&e.playerId===t.ownId&&n.crowned(),Y.setState({feed:this.feed.entries})}get isPlaying(){return this.world?.alive===!0&&Y.getState().death===null&&!this.stopped}respawn(e){this.net.respawn(e)}leave(){this.stopped=!0,this.deps.sound.setBoosting(!1),this.net.leave(),Y.setState(Mi,!0)}coast(){let{world:e}=this;e?.alive&&L.getState().status===`connected`&&this.sendTick(e,e.predictor.head.angle,!1),this.deps.sound.setBoosting(!1),this.accumulatorMs=0}update(e,t){let{world:n,steer:r}=this;if(!n)return;let{camera:i,input:a}=this.deps,o=L.getState().status===`connected`;if(n.own?a.sample(i,n.own,r):r.boost=!1,n.alive&&o&&e-this.lastSnapshotMs<Ta)for(this.accumulatorMs=Math.min(this.accumulatorMs+t,n.tickMs*Ca);this.accumulatorMs>=n.tickMs;)this.accumulatorMs-=n.tickMs,this.sendTick(n,r.angle,r.boost);let s=Math.min(.1,t/1e3);n.update(e,s,this.accumulatorMs/1e3,r.angle,r.boost);let{focus:c,config:l}=n;this.needsCameraJump&&n.alive?(i.jumpTo(c.x,c.y,c.mass,l),this.needsCameraJump=!1):i.follow(c.x,c.y,c.vx,c.vy,c.mass,l,s),this.reducedMotion||Ft(n.effects,i,e/1e3),this.updateHints(n,s),e-this.lastHudMs>=wa&&(this.lastHudMs=e,this.updateHud(n,e))}sendTick(e,t,n){this.net.sendInput(e.predictor.advance(t,n),t,n,e.viewTick)}canBoost(e){let{own:t,config:n,ownMass:r}=e;return t!==null&&qe(r,t.tangle>.5,t.nectar>.5,n)}updateHints(e,t){let{own:n,config:r}=e;if(!n)return;let i=this.steer.boost&&this.canBoost(e);this.deps.sound.setBoosting(i);let{tutorial:a}=this;if(a.done)return;let o=a.update({dtSec:t,turned:w(n.angle-this.lastAngle),boosting:i,canBoost:this.canBoost(e),length:n.length,loopLength:Math.sqrt(4*Math.PI*r.loopMinArea)*Da,loopsClosed:this.loopsClosed});this.lastAngle=n.angle,a.done&&_i(),Y.getState().hint!==o&&Y.setState({hint:o})}updateHud(e,t){let{players:n}=this.roster,r=wn(n,e.ownId);this.feed.expire(t),Y.setState({mass:e.alive?Math.floor(e.ownMass):Y.getState().mass,rank:r.ownRank,playerCount:r.playerCount,kills:this.roster.find(e.ownId)?.kills??0,leaderboard:r.rows,canBoost:this.canBoost(e),tangled:(e.own?.tangle??0)>.5,powerUps:e.powerUps.list(t),feed:this.feed.entries})}},ka=8e3,Aa=100,ja=class{renderer;camera=new Mt;input;game=null;sound=new lt;menuScene=new un;minimap=new ya;goldArrow=new Yi;stage=X(`menu-stage`);stageArea={centerX:0,centerY:0,width:1,height:1};frameOptions={labels:{names:!0},reducedMotion:!1};connector=null;lastFrameMs=0;lastMinimapMs=0;joinId=0;constructor(e){this.renderer=e;let t=Bi(e),n=ba();oa({play:e=>void this.play(e),openSettings:n}),Hi(X(`menu-skins`),t),Hi(X(`death-skins`),t);let r=qi({respawn:()=>this.game?.respawn(J.getState().skin),leave:()=>this.leave(),openSettings:n},t);ta(()=>r.openPause()),Sa(),this.input=new Cn({surface:e.canvas,joystick:X(`joystick`),boostButton:X(`boost-button`)},{isPlaying:()=>this.game?.isPlaying===!0&&!Pi(),pause:()=>r.openPause()}),this.applySettings(),J.subscribe(()=>this.applySettings()),window.matchMedia(`(prefers-reduced-motion: reduce)`).addEventListener(`change`,()=>this.applySettings());for(let e of[`pointerdown`,`keydown`])window.addEventListener(e,()=>this.sound.unlock(),{passive:!0});document.addEventListener(`click`,e=>{e.target instanceof Element&&e.target.closest(`button, input, label`)&&(e.target.closest(`#boost-button`)||this.sound.click())}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.input.releaseAll(),this.game?.coast(),this.sound.suspend()):this.sound.resume()});let i=new ResizeObserver(()=>this.resize());i.observe(e.canvas),i.observe(this.stage),this.resize(),e.warmUp()}start(){requestAnimationFrame(e=>{this.lastFrameMs=e,this.frame(e)});try{let e=mt({VITE_GAME_SERVER_URL:`wss://game-api.wolfscatt.com/schlange`,VITE_ALLOW_INSECURE_SERVER:void 0,DEV:!1});this.connector=new Bn(e.serverUrl)}catch(e){L.setState({status:`error`,error:{title:`This build is not set up correctly`,detail:e instanceof Error?e.message:`The server address is invalid.`}});return}let e=R.read();e&&this.resume(this.connector,e)}applySettings(){let e=J.getState();this.sound.setVolume(e.volume,e.muted),this.sound.setAmbience(e.ambience),this.renderer.setQuality(e.quality),this.menuScene.setSkin(e.skin),this.frameOptions.labels.names=e.showNames,this.frameOptions.reducedMotion=Si(),document.body.dataset.hand=e.leftHanded?`left`:`right`,document.body.dataset.motion=this.frameOptions.reducedMotion?`reduced`:`full`}resize(){let{clientWidth:e,clientHeight:t}=this.renderer.canvas;this.camera.resize(e,t),this.renderer.resize(e,t);let n=this.stage.getBoundingClientRect();n.width!==0&&(this.stageArea.centerX=n.left+n.width/2,this.stageArea.centerY=n.top+n.height/2,this.stageArea.width=n.width,this.stageArea.height=n.height)}async resume(e,t){let n=++this.joinId;L.setState({status:`connecting`,resuming:!0,error:null});let r=await e.resume(t);n===this.joinId&&(r?this.enter(r):(R.clear(),L.setState({status:`idle`,resuming:!1})))}async play(e){let{connector:t}=this;if(!t||L.getState().status===`connecting`)return;let n=++this.joinId;L.setState({status:`connecting`,resuming:!1,error:null});try{let r=await t.join(e,J.getState().skin);n===this.joinId?this.enter(r):r.leave(!0)}catch(e){if(n!==this.joinId)return;L.setState({status:`error`,error:jn(e)})}}enter(e){this.game?.leave();let t=new Oa(e,{sound:this.sound,input:this.input,camera:this.camera},{onEnd:e=>{this.game===t&&this.toMenu(e)}});this.game=t,setTimeout(()=>{this.game!==t||t.welcome||(t.leave(),this.game=null,L.setState({status:`error`,resuming:!1,error:{title:`The server is not answering`,detail:`Try again in a moment.`}}))},ka)}toMenu(e){this.game=null;let t=Mn(e);L.setState({phase:`menu`,status:t?`error`:`idle`,error:t,rttMs:null,resuming:!1})}leave(){this.game?.leave(),this.game=null,L.setState({phase:`menu`,status:`idle`,error:null,rttMs:null})}frame=e=>{requestAnimationFrame(this.frame);let t=e-this.lastFrameMs;this.lastFrameMs=e;let{game:n,camera:r,renderer:i,frameOptions:a}=this,{reducedMotion:o}=a,s=n?.world;if(n&&s){s.effects.density=Ma(o),n.reducedMotion=o,n.update(e,t),i.render(s,r,e,t,a);let c=s.items.find(e=>e.kind===x.GoldenApple);this.goldArrow.update(s.alive?c:void 0,r),e-this.lastMinimapMs>Aa&&(this.lastMinimapMs=e,this.minimap.draw(s))}else{let n=Math.min(.05,t/1e3);this.menuScene.update(r,this.stageArea,e,n,o),i.render(this.menuScene,r,e,t,a)}}};function Ma(e){return e?.25:J.getState().quality===`low`?.5:1}var Na=X(`fatal`);function Pa(e,t){let n=document.createElement(`h2`);n.textContent=e;let r=document.createElement(`p`);r.textContent=t,Na.replaceChildren(n,r),Na.hidden=!1}function Fa(){let e=X(`stage`);try{return new ci(e)}catch{return null}}var Ia=Fa();Ia?(Ia.canvas.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),Pa(`The graphics driver was reset`,`Restoring the garden. The game is still running.`)}),Ia.canvas.addEventListener(`webglcontextrestored`,()=>{Na.hidden=!0}),new ja(Ia).start()):Pa(`Schlange needs WebGL 2`,`Turn on hardware acceleration in your browser settings, or open the game in a current version of Chrome, Edge, Firefox or Safari.`);