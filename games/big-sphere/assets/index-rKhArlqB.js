import{a as e,c as t,d as n,f as r,i,l as a,n as o,o as s,p as c,r as l,s as u,t as d,u as f}from"./net-C2AIOnut.js";import{a as ee,c as te,d as p,f as ne,i as re,l as ie,m as ae,n as oe,o as se,p as ce,r as le,s as ue,t as de,u as fe}from"./three-gUHeTCUY.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var pe=18,me=45,he=[0,2,4,7,9,12,14,16,19,21,24],ge=class{context=null;master=null;noise=null;level=0;voices=0;lastFood=0;streak=0;setVolume(e,t){this.level=t?0:e*e,this.master&&this.context&&this.master.gain.setTargetAtTime(this.level,this.context.currentTime,.02)}unlock(){if(typeof AudioContext<`u`){if(!this.context){let e=new AudioContext({latencyHint:`interactive`}),t=e.createDynamicsCompressor();this.master=e.createGain(),this.master.gain.value=this.level,this.master.connect(t).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate/2,e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e+=1)n[e]=Math.random()*2-1;this.context=e}this.context.state===`suspended`&&this.context.resume().catch(()=>void 0)}}suspend(){this.context?.state===`running`&&this.context.suspend().catch(()=>void 0)}resume(){this.context?.state===`suspended`&&this.context.resume().catch(()=>void 0)}play(e,t,n){let{context:r,master:i}=this;if(!r||!i||r.state!==`running`||this.level===0||this.voices>=pe)return;let a=r.currentTime+(t.delay??0),o=r.createGain();o.gain.setValueAtTime(1e-4,a),o.gain.exponentialRampToValueAtTime(t.gain,a+.008),o.gain.exponentialRampToValueAtTime(1e-4,a+t.duration),n?e.connect(n).connect(o):e.connect(o),o.connect(i),this.voices+=1,e.onended=()=>{--this.voices,e.disconnect(),n?.disconnect(),o.disconnect()},e.start(a),e.stop(a+t.duration+.02)}tone(e){if(!this.context)return;let t=this.context.createOscillator();t.type=e.type;let n=this.context.currentTime+(e.delay??0);t.frequency.setValueAtTime(e.from,n),t.frequency.exponentialRampToValueAtTime(e.to,n+e.duration),this.play(t,e)}whoosh(e){if(!this.context||!this.noise)return;let t=this.context.createBufferSource();t.buffer=this.noise,t.loop=!0;let n=this.context.createBiquadFilter();n.type=`bandpass`,n.Q.value=1.1;let r=this.context.currentTime+(e.delay??0);n.frequency.setValueAtTime(e.from,r),n.frequency.exponentialRampToValueAtTime(e.to,r+e.duration),this.play(t,{...e,type:`sine`},n)}food(e){let t=performance.now();if(t-this.lastFood<me&&!e)return;this.streak=t-this.lastFood<600?(this.streak+1)%he.length:0,this.lastFood=t;let n=420*2**(he[this.streak]/12)*(.99+Math.random()*.02);if(this.tone({type:`sine`,from:n,to:n*1.25,duration:.09,gain:.13}),!e)return;let r={type:`triangle`,duration:.3,gain:.12};this.tone({...r,from:1047,to:1047}),this.tone({...r,from:1568,to:1568,delay:.06})}absorb(e){let t=Math.max(.4,1-Math.log10(Math.max(10,e))*.16);this.tone({type:`sine`,from:330*t,to:85*t,duration:.34,gain:.5}),this.tone({type:`triangle`,from:180,to:620,duration:.16,gain:.2,delay:.1}),this.whoosh({from:900,to:260,duration:.25,gain:.2})}split(){this.whoosh({from:500,to:2600,duration:.2,gain:.3}),this.tone({type:`triangle`,from:260,to:640,duration:.14,gain:.22})}eject(){this.tone({type:`sine`,from:540,to:200,duration:.1,gain:.24}),this.whoosh({from:1500,to:700,duration:.08,gain:.1})}merge(){this.tone({type:`sine`,from:220,to:330,duration:.22,gain:.24}),this.tone({type:`sine`,from:330,to:440,duration:.24,gain:.16,delay:.07})}death(){this.tone({type:`triangle`,from:440,to:70,duration:.8,gain:.35}),this.tone({type:`sine`,from:220,to:45,duration:1,gain:.4,delay:.08}),this.whoosh({from:1200,to:120,duration:.7,gain:.18})}spawn(){this.tone({type:`sine`,from:200,to:520,duration:.24,gain:.25}),this.tone({type:`triangle`,from:780,to:784,duration:.3,gain:.1,delay:.14})}click(){this.tone({type:`sine`,from:620,to:480,duration:.05,gain:.14})}},_e={Ping:`ping`,DirectionInput:`direction_input`},ve={InvalidInput:4011,RateLimited:4012};f({seq:a().int().min(0),angle:a().finite().min(-Math.PI).max(Math.PI)}),f({clientTime:a().finite().min(0)});var ye=f({simulationHz:a().int().min(10).max(120).default(30),patchHz:a().int().min(5).max(60).default(20),inputHz:a().int().min(20).max(30).default(20),interpolationDelayMs:a().int().min(0).max(500).default(100),renderTargetFps:a().int().min(30).max(240).default(60),maxClients:a().int().min(1).max(200).default(20)});f({SIMULATION_HZ:i().int().min(10).max(120).optional(),PATCH_HZ:i().int().min(5).max(60).optional(),INPUT_HZ:i().int().min(20).max(30).optional(),INTERPOLATION_DELAY_MS:i().int().min(0).max(500).optional(),RENDER_TARGET_FPS:i().int().min(30).max(240).optional(),MAX_CLIENTS:i().int().min(1).max(200).optional()});function be(e={}){return ye.parse(e)}var xe=`big_sphere_arena`;be({simulationHz:30,patchHz:20,inputHz:20,interpolationDelayMs:100,renderTargetFps:60,maxClients:20});var m=a().finite().positive(),h=a().finite().min(0),Se=f({worldSize:m.min(1e3).max(2e4),foodCount:a().int().min(0).max(2e4),foodMass:m,richFoodEvery:a().int().min(2),richFoodMass:m,foodRadius:m,richFoodRadius:m,foodRespawnMs:h,startMass:m,maxCellMass:m,radiusPerSqrtMass:m,decayPerSecond:h.max(.5),decayMinMass:m,baseSpeed:m,speedExponent:h.max(1),minSpeed:m,boostDrag:m,absorbMassRatio:a().finite().min(1.01),absorbCoverage:a().finite().min(0).max(1),spawnProtectionMs:h,maxCells:a().int().min(1).max(64),splitMinMass:m,splitSpeed:m,splitSpeedPerRadius:h,splitCooldownMs:h,mergeBaseMs:h,mergeMsPerMass:h,mergeMaxMs:h.max(65e3),ejectMinMass:m,ejectCost:m,ejectMass:m,ejectSpeed:m,ejectCooldownMs:h,ejectLifetimeMs:m,maxEjected:a().int().min(0).max(5e3)}).refine(e=>e.ejectMass<=e.ejectCost,`ejectMass must not exceed ejectCost`).refine(e=>e.ejectMinMass>e.ejectCost,`ejectMinMass must exceed ejectCost`).refine(e=>e.maxCellMass>=e.startMass,`maxCellMass must be at least startMass`),Ce=Se.parse({worldSize:7e3,foodCount:4e3,foodMass:1,richFoodEvery:16,richFoodMass:5,foodRadius:9,richFoodRadius:15,foodRespawnMs:4e3,startMass:20,maxCellMass:22500,radiusPerSqrtMass:6,decayPerSecond:.002,decayMinMass:100,baseSpeed:330,speedExponent:.2,minSpeed:70,boostDrag:4,absorbMassRatio:1.25,absorbCoverage:.4,spawnProtectionMs:3e3,maxCells:16,splitMinMass:40,splitSpeed:900,splitSpeedPerRadius:4,splitCooldownMs:150,mergeBaseMs:12e3,mergeMsPerMass:10,mergeMaxMs:3e4,ejectMinMass:36,ejectCost:14,ejectMass:11,ejectSpeed:950,ejectCooldownMs:100,ejectLifetimeMs:6e4,maxEjected:400});function g(e,t){return t.radiusPerSqrtMass*Math.sqrt(e)}function we(e,t){let n=t.baseSpeed*(e/t.startMass)**+-t.speedExponent;return Math.max(t.minSpeed,Math.min(t.baseSpeed,n))}function Te(e,t){return e%t.richFoodEvery===0}function Ee(e,t){return Te(e,t)?t.richFoodRadius:t.foodRadius}function De(e,t,n,r){return e>=t*r.absorbMassRatio&&n<=g(e,r)-g(t,r)*r.absorbCoverage}var Oe=1920,ke=1200;function Ae(e){return Math.max(1,e/60)**.4}var _={Ready:`ready`,Input:`input`,Split:`split`,Eject:`eject`,Respawn:`respawn`},v={Welcome:`welcome`,Snapshot:`snap`,Death:`death`},je=4013,y=4e3;f({seq:a().int().min(1).max(0xffffffff),x:a().finite().min(-4e3).max(y),y:a().finite().min(-4e3).max(y)}),c([u(),s(),n({})]),f({name:r().max(200).optional()}).nullish().transform(e=>({name:e?.name??``}));var Me=f({playerId:a().int().min(1).max(65535),simulationHz:a().positive(),patchHz:a().positive(),interpolationDelayMs:a().min(0),reconnectWindowSeconds:a().min(0),gameplay:Se}),Ne=f({score:a(),mass:a(),peakMass:a(),rank:a().int(),playerCount:a().int(),survivedMs:a(),playersAbsorbed:a().int(),killerName:r()});function Pe(e){let t=e.normalize(`NFC`).replace(/[\p{C}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}\u2800]/gu,``).replace(/\s+/gu,` `).trim();return Array.from(t).slice(0,16).join(``).trim()}var Fe=[`Lunar`,`Neon`,`Turbo`,`Velvet`,`Cosmic`,`Mellow`,`Rogue`,`Solar`],Ie=[`Orb`,`Comet`,`Marble`,`Bubble`,`Pearl`,`Quasar`,`Drop`,`Moon`];function Le(e){let t=t=>t[Math.floor(e()*t.length)]??`Orb`;return`${t(Fe)} ${t(Ie)}`}var Re=14400,ze=.45;function b(e){return e.boostX*e.boostX+e.boostY*e.boostY>Re}function Be(e,t){let n=Math.min(g(e.mass,t)*.5,t.worldSize/2);e.x=Math.max(n,Math.min(t.worldSize-n,e.x)),e.y=Math.max(n,Math.min(t.worldSize-n,e.y))}function Ve(e,t,n,r,i){let a=0,o=0,s=0;for(let t of e)a+=t.mass,o+=t.x*t.mass,s+=t.y*t.mass;if(a<=0)return;o/=a,s/=a;let c=o+t,l=s+n,u=t!==0||n!==0,d=Math.exp(-i.boostDrag*r),f=(1-d)/i.boostDrag;for(let t of e){let n=we(t.mass,i);if(u){let e=c-t.x,a=l-t.y,o=Math.hypot(e,a);if(o>.001){let s=Math.min(1,o/(g(t.mass,i)+20)),c=Math.min(o,n*s*r);t.x+=e/o*c,t.y+=a/o*c}}if(e.length>1&&t.mergeInMs<=0){let e=o-t.x,i=s-t.y,a=Math.hypot(e,i);if(a>.001){let o=Math.min(a,n*ze*r);t.x+=e/a*o,t.y+=i/a*o}}t.x+=t.boostX*f,t.y+=t.boostY*f,t.boostX*=d,t.boostY*=d,t.mergeInMs=Math.max(0,t.mergeInMs-r*1e3)}for(let t=0;t<e.length;t+=1){let n=e[t];for(let a=t+1;a<e.length;a+=1){let t=e[a];if(n.mergeInMs<=0&&t.mergeInMs<=0||b(n)||b(t))continue;let o=t.x-n.x,s=t.y-n.y,c=Math.hypot(o,s),l=g(n.mass,i)+g(t.mass,i)-c;if(l<=0)continue;c<.001&&(o=1,s=0,c=1);let u=l*Math.min(1,r*12),d=t.mass/(n.mass+t.mass);n.x-=o/c*u*d,n.y-=s/c*u*d,t.x+=o/c*u*(1-d),t.y+=s/c*u*(1-d)}}for(let t of e)Be(t,i)}var He={FoodReset:1,Alive:2},x={Absorbed:1,Merged:2,EjectaEaten:3};function Ue(e){if(e===x.Absorbed||e===x.Merged||e===x.EjectaEaten)return e;throw RangeError(`Unknown removal kind ${e}`)}function We(e,t){let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=0,i=()=>{let e=n.getUint8(r);return r+=1,e},a=()=>{let e=n.getUint16(r,!0);return r+=2,e},o=()=>{let e=n.getUint32(r,!0);return r+=4,e},s=()=>{let e=n.getFloat32(r,!0);return r+=4,e},c=()=>a()/65535*t,l=(e,t)=>{let n=[];for(let r=0;r<e;r+=1)n.push(t());return n},u=o(),d=o(),f=i(),ee=a(),te=a(),p=a(),ne=a(),re=a(),ie=a(),ae={tick:u,ackSeq:d,foodReset:(f&He.FoodReset)!==0,alive:(f&He.Alive)!==0,ownProtected:!!(f&4),ownCells:l(ee,()=>({id:o(),x:s(),y:s(),mass:s(),boostX:s(),boostY:s(),mergeInMs:a()})),cells:l(te,()=>({id:o(),playerId:a(),x:c(),y:c(),mass:s(),isProtected:i()===1})),ejecta:l(p,()=>({id:o(),x:c(),y:c(),color:i()})),foodAdds:l(ne,()=>({index:a(),x:c(),y:c()})),foodRemoves:l(re,()=>({index:a(),eaterCellId:o()})),removals:l(ie,()=>({kind:Ue(i()),victimId:o(),eaterCellId:o()}))};if(r!==e.byteLength)throw RangeError(`Snapshot has trailing bytes`);return ae}var Ge=new Set([`localhost`,`127.0.0.1`,`0.0.0.0`,`[::1]`]),Ke=new Set([`http:`,`https:`,`ws:`,`wss:`]),qe=new Set([`https:`,`wss:`]);function Je(e){let t=e.toLowerCase().replace(/\.+$/,``);return Ge.has(t)||t.endsWith(`.localhost`)}function Ye(e){let t=e.DEV===!0,n=e.VITE_SERVER_URL?.trim()||(t?`http://localhost:2568`:``);if(!n)throw Error(`VITE_SERVER_URL is required in production, e.g. https://play.example.com`);if(!URL.canParse(n))throw Error(`VITE_SERVER_URL is not a valid URL: ${n}`);let r=new URL(n);if(!Ke.has(r.protocol))throw Error(`VITE_SERVER_URL must use http(s) or ws(s), received ${r.protocol}`);if(!t&&e.VITE_ALLOW_INSECURE_SERVER!==`true`){if(!qe.has(r.protocol))throw Error(`VITE_SERVER_URL must use https:// or wss:// in production`);if(Je(r.hostname))throw Error(`VITE_SERVER_URL must not point to a local host in production`)}return{serverUrl:n.replace(/\/+$/,``)}}var Xe=[`#ff5a5f`,`#ff8c32`,`#ffcf3f`,`#a8e04a`,`#35d07f`,`#1fcfc0`,`#35b6ff`,`#4a7dff`,`#8f74ff`,`#e263f0`,`#ff62a5`,`#f1ead8`];function Ze(e){let t=Number.parseInt(e.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}var Qe=Xe.map(Ze);function S(e){return Qe[(e%12+12)%12]}function $e(e){return Xe[(e%12+12)%12]}var C=640,w={Mote:0,Ring:1,Pellet:2},et=class{data=new Float32Array(C*8);count=0;density=1;x=new Float32Array(C);y=new Float32Array(C);vx=new Float32Array(C);vy=new Float32Array(C);size=new Float32Array(C);age=new Float32Array(C);life=new Float32Array(C);kind=new Uint8Array(C);rgb=new Float32Array(C*3);target=Array(C).fill(null);clear(){this.target.fill(null),this.count=0}spawn(e,t,n,r,i,a){if(this.count>=C)return-1;let o=this.count;return this.count+=1,this.kind[o]=e,this.x[o]=t,this.y[o]=n,this.vx[o]=0,this.vy[o]=0,this.size[o]=r,this.age[o]=0,this.life[o]=i,this.rgb.set(a,o*3),this.target[o]=null,o}burst(e,t,n,r,i){let a=Math.round(i*this.density);for(let i=0;i<a;i+=1){let i=Math.random()*Math.PI*2,a=n*(1.2+Math.random()*3)+40,o=.35+Math.random()*.45,s=Math.min(26,4+n*.1)*(.5+Math.random()*.8),c=e+Math.cos(i)*n*.7,l=t+Math.sin(i)*n*.7,u=this.spawn(w.Mote,c,l,s,o,r);if(u<0)return;this.vx[u]=Math.cos(i)*a,this.vy[u]=Math.sin(i)*a}}ring(e,t,n,r){this.spawn(w.Ring,e,t,n,.45,r)}suck(e,t,n,r,i){let a=this.spawn(w.Pellet,e,t,n,.17,r);a>=0&&(this.target[a]=i)}update(e){let t=Math.exp(-3.5*e);for(let t=this.count-1;t>=0;--t)this.age[t]+=e,this.age[t]>=this.life[t]&&this.removeAt(t);for(let n=0;n<this.count;n+=1){let r=this.age[n]/this.life[n],i=this.x[n],a=this.y[n],o=this.size[n],s=1,c=this.target[n];if(c){let e=r*r;i+=(c.x-i)*e,a+=(c.y-a)*e,o*=1-r*.55}else this.kind[n]===w.Ring?(o*=1+.9*(1-(1-r)*(1-r)),s=(1-r)*(1-r)):(this.x[n]=i+=this.vx[n]*e,this.y[n]=a+=this.vy[n]*e,this.vx[n]*=t,this.vy[n]*=t,o*=1-r*.7,s=1-r);let l=n*8;this.data[l]=i,this.data[l+1]=a,this.data[l+2]=o,this.data[l+3]=s,this.data[l+4]=this.rgb[n*3],this.data[l+5]=this.rgb[n*3+1],this.data[l+6]=this.rgb[n*3+2],this.data[l+7]=this.kind[n]}}removeAt(e){--this.count;let t=this.count;if(e!==t){let n=[this.x,this.y,this.vx,this.vy,this.size,this.age,this.life,this.kind];for(let r of n)r[e]=r[t];this.rgb.copyWithin(e*3,t*3,t*3+3),this.target[e]=this.target[t]}this.target[t]=null}},tt=class{data;count=0;dirtyFrom=1/0;dirtyTo=-1;config;slotByIndex;indexBySlot;constructor(e){this.config=e,this.data=new Float32Array(Math.max(1,e.foodCount)*8),this.slotByIndex=new Int32Array(e.foodCount).fill(-1),this.indexBySlot=new Int32Array(e.foodCount)}clear(){this.slotByIndex.fill(-1),this.count=0}add(e,t,n,r){if(e>=this.slotByIndex.length)return;let i=this.slotByIndex[e];i<0&&(i=this.count,this.count+=1,this.slotByIndex[e]=i,this.indexBySlot[i]=e);let a=S(this.colorOf(e)),o=i*8;this.data[o]=t,this.data[o+1]=n,this.data[o+2]=Ee(e,this.config),this.data[o+3]=e*.618034%1+(this.isRich(e)?2:0),this.data[o+4]=a[0],this.data[o+5]=a[1],this.data[o+6]=a[2],this.data[o+7]=r,this.touch(i)}remove(e,t){let n=this.slotByIndex[e]??-1;if(n<0)return!1;let r=n*8;t.x=this.data[r],t.y=this.data[r+1],--this.count;let i=this.count;if(n!==i){this.data.copyWithin(r,i*8,(i+1)*8);let e=this.indexBySlot[i];this.indexBySlot[n]=e,this.slotByIndex[e]=n,this.touch(n)}return this.slotByIndex[e]=-1,!0}isRich(e){return Te(e,this.config)}colorOf(e){return Math.imul(e+1,0x9e3779b1)>>>28}indexAt(e){return this.indexBySlot[e]}touch(e){this.dirtyFrom=Math.min(this.dirtyFrom,e),this.dirtyTo=Math.max(this.dirtyTo,e)}markClean(){this.dirtyFrom=1/0,this.dirtyTo=-1}},T={None:0,Danger:1,Edible:2},nt=520,rt=1.2;function it(e,t,n){let r=e>=t;return Math.max(e/(r?Oe:ke),t/(r?ke:Oe))*(Math.min(e,t)<nt?rt:1)/Ae(n)}function E(e,t){return 1-Math.exp(-e*t)}var at=class{x=0;y=0;zoom=1;width=1;height=1;resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t)}jumpTo(e,t,n){this.x=e,this.y=t,this.zoom=it(this.width,this.height,n)}follow(e,t,n,r){let i=E(9,r);this.x+=(e-this.x)*i,this.y+=(t-this.y)*i;let a=it(this.width,this.height,n);this.zoom*=(a/this.zoom)**+E(a>this.zoom?5:2.5,r)}screenToWorldX(e){return this.x+(e-this.width/2)/this.zoom}screenToWorldY(e){return this.y+(e-this.height/2)/this.zoom}worldToScreen(e,t){return{x:(e-this.x)*this.zoom+this.width/2,y:(t-this.y)*this.zoom+this.height/2}}},ot=[[.17,.62,6],[.075,.95,4],[.115,1.04,0],[.05,.45,5],[.06,1.12,9],[.13,.86,7],[.04,.78,11]],st=260,ct=560,lt=class{worldSize=Ce.worldSize;cells=[];ejecta=[];food=new tt({...Ce,foodCount:st});effects=new et;giant;moons=[];foodSideways=null;time=0;constructor(){let e={playerId:0,own:!1,x:0,y:0,r:1,mass:0,threat:T.None,protected:!1,alpha:1};this.giant={...e,id:0,color:2,seed:.31},ot.forEach(([,t,n],r)=>{this.moons.push({...e,id:r+1,color:n,seed:(r+1)*.618%1,orbit:t,speed:.09/Math.sqrt(t),phase:r*2.399+.9})}),this.cells.push(this.giant,...this.moons)}scatterFood(e){this.foodSideways=e,this.food.clear();let t=this.worldSize/2;for(let n=0;n<st;n+=1){let r=n*.754877%1,i=n*.56984%1,a=e?190+r*1300:(r-.5)*2200,o=e?420+(i-.5)*2200:760+i*1e3;this.food.add(n,t+a,t+o,0)}}update(e,t,n){this.time+=n?0:t;let r=this.worldSize/2;e.x=r+Math.sin(this.time*.05)*60,e.y=r+420+Math.cos(this.time*.04)*40,e.zoom=Math.max(e.width/1700,e.height/1250);let i=e.width/e.zoom,a=e.height/e.zoom,o=e.width>e.height;o!==this.foodSideways&&this.scatterFood(o);let s=o?Math.min(a*.56,i*.34):i*.56;this.giant.r=s*(1+.006*Math.sin(this.time*.8));let c=Math.sin(this.time*.05)*-20,l=Math.max(e.height*.7,ct)/e.zoom;this.giant.x=e.x+c+(o?i/2-s*.62:i*.16),this.giant.y=e.y+(o?a*.1:l-a/2+s),this.moons.forEach((e,t)=>{let n=e.phase+this.time*e.speed;e.r=s*ot[t][0],e.x=this.giant.x+Math.cos(n)*s*e.orbit*(o?.92:1),e.y=this.giant.y+Math.sin(n)*s*e.orbit*(o?1:.92)})}},ut=class{intervalMs;fire;holders=new Set;lastMs=-1/0;constructor(e,t){this.intervalMs=e,this.fire=t}press(e){return e-this.lastMs<this.intervalMs?!1:(this.lastMs=e,this.fire(),!0)}hold(e,t){this.holders.add(e),this.press(t)}release(e){this.holders.delete(e)}releaseAll(){this.holders.clear()}update(e){this.holders.size>0&&this.press(e)}};function dt(e){let t=Math.hypot(e.x,e.y);if(t<=4e3)return;let n=y/t*.9999;e.x*=n,e.y*=n}var ft=.12;function pt(e,t,n,r){let i=Math.hypot(e,t);if(i<ft){r.x=0,r.y=0;return}let a=i>.9?n*3:n*i;r.x=e/i*a,r.y=t/i*a,dt(r)}var mt=class{tiltX=0;tiltY=0;pointerId=null;originX=0;originY=0;surface;base;knob;isEnabled;radius=56;constructor(e,t,n){this.surface=e,this.base=t,this.knob=t.firstElementChild,this.isEnabled=n,e.addEventListener(`pointerdown`,this.onDown),e.addEventListener(`pointermove`,this.onMove),e.addEventListener(`pointerup`,this.onUp),e.addEventListener(`pointercancel`,this.onUp),e.addEventListener(`lostpointercapture`,this.onUp)}get active(){return this.pointerId!==null}onDown=e=>{e.pointerType!==`mouse`&&this.pointerId===null&&this.isEnabled()&&(this.pointerId=e.pointerId,this.surface.setPointerCapture(e.pointerId),this.originX=e.clientX,this.originY=e.clientY,this.base.dataset.active=`true`,this.place(e.clientX,e.clientY))};onMove=e=>{e.pointerId===this.pointerId&&this.place(e.clientX,e.clientY)};onUp=e=>{e.pointerId===this.pointerId&&this.release()};place(e,t){let n=e-this.originX,r=t-this.originY,i=Math.hypot(n,r);if(i>this.radius){let e=1-this.radius/i;this.originX+=n*e,this.originY+=r*e,n-=n*e,r-=r*e}this.tiltX=n/this.radius,this.tiltY=r/this.radius,this.base.style.transform=`translate(${this.originX}px, ${this.originY}px)`,this.knob.style.transform=`translate(${n}px, ${r}px)`}release(){this.pointerId=null,this.tiltX=0,this.tiltY=0,this.base.dataset.active=`false`,this.base.style.transform=``,this.knob.style.transform=``}},ht=125;function gt(e){return e instanceof HTMLElement&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName))}var _t=class{handlers;joystick;splitGate;ejectGate;pointerX=0;pointerY=0;usingMouse=!1;constructor(e,t){this.handlers=t,this.splitGate=new ut(ht,t.split),this.ejectGate=new ut(ht,t.eject),this.joystick=new mt(e.surface,e.joystick,()=>t.isPlaying()),this.setMode(window.matchMedia(`(pointer: coarse)`).matches?`touch`:`mouse`),window.addEventListener(`pointermove`,this.onPointer,{passive:!0}),window.addEventListener(`pointerdown`,this.onPointer,{passive:!0}),window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`blur`,()=>this.releaseAll()),window.addEventListener(`contextmenu`,e=>{gt(e.target)||e.preventDefault()}),document.addEventListener(`gesturestart`,e=>e.preventDefault()),this.bindButton(e.splitButton,()=>this.splitGate.press(performance.now())),this.bindButton(e.ejectButton,()=>this.ejectGate.hold(`button`,performance.now()),()=>this.ejectGate.release(`button`))}bindButton(e,t,n){e.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.button===0&&this.handlers.isPlaying()&&t()});for(let t of[`pointerup`,`pointercancel`,`pointerleave`])e.addEventListener(t,()=>n?.());e.addEventListener(`click`,e=>{e.detail===0&&this.handlers.isPlaying()&&(t(),n?.())})}setMode(e){this.usingMouse=e===`mouse`,document.body.dataset.input=e}onPointer=e=>{let t=e.pointerType===`mouse`?`mouse`:`touch`;document.body.dataset.input!==t&&this.setMode(t),t===`mouse`&&(this.pointerX=e.clientX,this.pointerY=e.clientY,this.hasPointer=!0)};hasPointer=!1;onKeyDown=e=>{e.ctrlKey||e.metaKey||e.altKey||!gt(e.target)&&this.handlers.isPlaying()&&(e.code===`Space`?(e.preventDefault(),e.repeat||this.splitGate.press(performance.now())):e.code===`KeyW`?(e.preventDefault(),e.repeat||this.ejectGate.hold(`key`,performance.now())):e.code===`Escape`&&(e.preventDefault(),this.handlers.pause()))};onKeyUp=e=>{e.code===`KeyW`&&this.ejectGate.release(`key`)};releaseAll(){this.ejectGate.releaseAll(),this.joystick.release()}sample(e,t,n,r){r.x=0,r.y=0,this.handlers.isPlaying()?(this.ejectGate.update(performance.now()),this.joystick.active?pt(this.joystick.tiltX,this.joystick.tiltY,n,r):this.usingMouse&&this.hasPointer&&(r.x=e.screenToWorldX(this.pointerX)-t.x,r.y=e.screenToWorldY(this.pointerY)-t.y,dt(r))):this.releaseAll()}};function vt(e,t){let n=e.filter(e=>e.alive).sort((e,t)=>t.score-e.score||t.mass-e.mass||e.pid-t.pid),r=n.findIndex(e=>e.pid===t),i=(e,n)=>({rank:n+1,playerId:e.pid,name:e.name,score:Math.floor(e.score),isOwn:e.pid===t,isBot:e.bot===!0}),a=n.slice(0,10).map(i);return r>=10&&a.push(i(n[r],r)),{rows:a,ownRank:r+1,playerCount:n.length}}var yt=class{looks=new Map;players=[];update(e){if(this.players=[],e.players?.forEach(e=>{this.players.push(e),this.looks.set(e.pid,{name:e.name,color:e.color})}),this.looks.size>this.players.length+64){let e=new Set(this.players.map(e=>e.pid));for(let t of this.looks.keys())e.has(t)||this.looks.delete(t)}}look(e){return this.looks.get(e)}},bt=e=>{let t,n=new Set,r=(e,r)=>{let i=typeof e==`function`?e(t):e;if(!Object.is(i,t)){let e=t;t=r??(typeof i!=`object`||!i)?i:Object.assign({},t,i),n.forEach(n=>n(t,e))}},i=()=>t,a={setState:r,getState:i,getInitialState:()=>o,subscribe:e=>(n.add(e),()=>n.delete(e))},o=t=e(r,i,a);return a},D=(e=>e?bt(e):bt),xt={phase:`menu`,status:`idle`,error:null,rttMs:null,resuming:!1},O=D(()=>xt),k=class extends Error{name=`TimeoutError`},St={title:`Can’t reach the game server`,detail:`Check your internet connection, then try again.`};function Ct(e){let t=e instanceof o?e.code:void 0,n=typeof t==`number`&&t>=502&&t<=504;if(e instanceof k||n)return{title:`The server is not answering`,detail:`It may be starting up. Try again.`};let r=e instanceof Error?e.message:``;return/full|locked|no rooms|maxclients|already/i.test(r)?{title:`The arena is full`,detail:`Wait a few seconds, then try again.`}:typeof t==`number`?{title:`The server refused the connection`,detail:`Try again in a moment.`}:St}function wt(e){switch(e){case l.CONSENTED:return null;case ve.RateLimited:return{title:`You were disconnected`,detail:`The server received too many actions at once. Play again to rejoin.`};case je:return{title:`You were away for a while`,detail:`Your place went to another player. Play again to rejoin.`};case ve.InvalidInput:return{title:`You were disconnected`,detail:`The server could not read your input. Reload the page, then play again.`};case l.SERVER_SHUTDOWN:return{title:`The server is restarting`,detail:`Try again in a few seconds.`};case l.FAILED_TO_RECONNECT:case l.ABNORMAL_CLOSURE:return{title:`The connection was lost`,detail:`Your spheres could not be recovered. Play again to start fresh.`};default:return{title:`The game ended unexpectedly`,detail:`Play again to rejoin the arena.`}}}var A=`big-sphere.resume`,j={read(){try{return sessionStorage.getItem(A)}catch{return null}},write(e){try{sessionStorage.setItem(A,e)}catch{}},clear(){try{sessionStorage.removeItem(A)}catch{}}},Tt=2e3,Et=class{room;handlers;pingTimer;online=!0;welcomed=!1;ended=!1;constructor(e,t){this.room=e,this.handlers=t;let{reconnection:n}=e;n.minUptime=0,n.delay=150,n.minDelay=300,n.maxDelay=2e3,n.maxRetries=20,e.onMessage(v.Welcome,e=>{let n=Me.safeParse(e);n.success&&!this.ended&&(this.welcomed=!0,t.onWelcome(n.data))}),e.onMessage(v.Snapshot,e=>{this.ended||t.onSnapshot(e)}),e.onMessage(v.Death,e=>{let n=Ne.safeParse(e);n.success&&!this.ended&&t.onDeath(n.data)}),e.onStateChange(e=>{this.ended||t.onState(e)}),e.onError(()=>void 0),e.onDrop(()=>{this.online=!1,this.welcomed=!1,this.ended||t.onDrop()}),e.onReconnect(()=>{queueMicrotask(()=>{this.ended||(this.online=!0,j.write(e.reconnectionToken),e.send(_.Ready,{}))})}),e.onLeave(n=>{let r=!this.ended;this.stop(),e.removeAllListeners(),r&&t.onEnd(n)}),j.write(e.reconnectionToken),e.send(_.Ready,{}),this.pingTimer=setInterval(()=>void this.ping(),Tt),this.ping()}send(e,t){this.online&&this.welcomed&&!this.ended&&this.room.send(e,t)}sendInput(e,t,n){this.send(_.Input,{seq:e,x:t,y:n})}split(){this.send(_.Split,{})}eject(){this.send(_.Eject,{})}respawn(){this.send(_.Respawn,{})}leave(){this.ended||(this.stop(),this.room.leave(!0).catch(()=>void 0))}stop(){this.ended||(this.ended=!0,clearInterval(this.pingTimer),j.clear())}async ping(){if(!this.online||this.ended)return;let e=performance.now();try{await this.room.request(_e.Ping,{clientTime:Date.now()},{timeout:5e3}),this.ended||this.handlers.onRtt(performance.now()-e)}catch{}}},Dt=12e3,Ot=3,kt=350;async function At(e){let t,n=!1;e.then(e=>{n&&e.leave(!0)},()=>void 0);let r=new Promise((e,r)=>{t=setTimeout(()=>{n=!0,r(new k(`Join timed out`))},Dt)});try{return await Promise.race([e,r])}finally{clearTimeout(t)}}var jt=class{client;constructor(e){this.client=new d(e)}join(e){return At(this.client.joinOrCreate(xe,{name:e}))}async resume(e){for(let t=0;t<Ot;t+=1){t>0&&await new Promise(e=>setTimeout(e,kt));try{return await At(this.client.reconnect(e))}catch(e){if(e instanceof k)return null}}return null}},M=240,Mt=250,Nt=class{samples=new Float32Array(M);sorted=new Float32Array(M);count=0;push(e){e<=0||e>Mt||(this.samples[this.count%M]=e,this.count+=1)}percentile(e){let t=Math.min(this.count,M);if(t===0)return 0;let n=this.sorted.subarray(0,t);return n.set(this.samples.subarray(0,t)),n.sort(),n[Math.min(t-1,Math.floor(t*e))]}},Pt=1500,Ft=21,It=.8,Lt=class{scale=1;elapsed=0;frames=0;minScale;constructor(e=.5){this.minScale=e}reset(){this.scale=1,this.elapsed=0,this.frames=0}push(e){if(e<=0||e>Mt||(this.elapsed+=e,this.frames+=1,this.elapsed<Pt))return!1;let t=this.elapsed/this.frames;return this.elapsed=0,this.frames=0,t<Ft||this.scale<=this.minScale?!1:(this.scale=Math.max(this.minScale,this.scale*It),!0)}},Rt=new Float32Array([-1,-1,1,-1,1,1,-1,1]),zt=[0,1,2,0,2,3],Bt=class{mesh;data;stride;capacity;buffer;constructor(e){this.stride=e.layout.reduce((e,[,t])=>e+t,0),this.capacity=e.capacity,this.data=new Float32Array(e.capacity*this.stride),this.buffer=new ue(this.data,this.stride),this.buffer.setUsage(re);let t=new se;t.setAttribute(`corner`,new oe(Rt,2)),t.setIndex(zt);let n=0;for(let[r,i]of e.layout)t.setAttribute(r,new te(this.buffer,i,n)),n+=i;t.instanceCount=0,this.mesh=new p(t,N(e)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=e.order,this.mesh.visible=!1}upload(e,t){t<=e||(this.buffer.addUpdateRange(e*this.stride,(t-e)*this.stride),this.buffer.needsUpdate=!0)}setCount(e){this.mesh.geometry.instanceCount=e,this.mesh.visible=e>0}commit(e){this.upload(0,e),this.setCount(e)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function N(e){return new ae({glslVersion:ee,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,uniforms:e.uniforms,transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,toneMapped:!1})}function Vt(){let e=new se;return e.setAttribute(`corner`,new oe(Rt,2)),e.setIndex(zt),e.instanceCount=1,e}var P=2048,F=1024,I=512,L=80,Ht=P/I;Math.floor(F/L)-1;var Ut=50,Wt=8,Gt=`ui-rounded, "SF Pro Rounded", Bahnschrift, "Segoe UI", Roboto, system-ui, sans-serif`,Kt=class{texture;digits=[];context;names=new Map;capacity=44;constructor(){let e=document.createElement(`canvas`);e.width=P,e.height=F;let t=e.getContext(`2d`);if(!t)throw Error(`2D canvas is not available`);this.context=t,this.texture=new le(e),this.texture.flipY=!1,this.texture.premultiplyAlpha=!0,this.texture.minFilter=fe,this.texture.magFilter=ie,this.texture.anisotropy=2;let n=0;for(let e=0;e<10;e+=1){let t=this.draw(String(e),n,0,100);this.digits.push(t),n+=100}}name(e){let t=this.names.get(e);if(t)return this.names.delete(e),this.names.set(e,t),t.region;let n=this.names.size;if(n>=this.capacity){let[e,t]=this.names.entries().next().value;this.names.delete(e),n=t.slot}let r=n%Ht*I,i=(1+Math.floor(n/Ht))*L,a=this.draw(e,r,i,I);return this.names.set(e,{region:a,slot:n}),a}draw(e,t,n,r){let{context:i}=this;i.clearRect(t,n,r,L),i.font=`700 ${Ut}px ${Gt}`,i.textBaseline=`middle`,i.lineJoin=`round`;let a=r-16,o=Math.min(a,Math.max(8,i.measureText(e).width)),s=n+L/2+3;return i.lineWidth=9,i.strokeStyle=`rgba(8, 13, 36, 0.78)`,i.strokeText(e,t+Wt,s,a),i.fillStyle=`#f8f6ee`,i.fillText(e,t+Wt,s,a),this.texture.needsUpdate=!0,{u0:t/P,v0:n/F,u1:(t+o+16)/P,v1:(n+L)/F,aspect:(o+16)/L}}dispose(){this.texture.dispose(),this.names.clear()}},R=`
vec4 projectWorld(vec2 world) {
  return projectionMatrix * modelViewMatrix * vec4(world, 0.0, 1.0);
}
`,qt=`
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
`,Jt=`
in vec2 corner;
in vec4 aBox;   // center x, y, half width, half height
in vec4 aUv;    // u0, v0, u1, v1
in float aAlpha;
out vec2 vUv;
out float vAlpha;
${R}
void main() {
  vUv = mix(aUv.xy, aUv.zw, corner * 0.5 + 0.5);
  vAlpha = aAlpha;
  gl_Position = projectWorld(aBox.xy + corner * aBox.zw);
}
`,Yt=`
precision highp float;
in vec2 vUv;
in float vAlpha;
uniform sampler2D uAtlas;
out vec4 outColor;
void main() {
  outColor = texture(uAtlas, vUv) * vAlpha;
}
`,Xt=`
in vec2 corner;
uniform vec4 uPointer; // x, y, direction x, y
uniform float uSize;
out vec2 vP;
${R}
void main() {
  vP = corner;
  vec2 dir = uPointer.zw;
  vec2 side = vec2(-dir.y, dir.x);
  gl_Position = projectWorld(uPointer.xy + (dir * corner.x + side * corner.y) * uSize);
}
`,Zt=`
precision highp float;
in vec2 vP;
uniform float uAlpha;
out vec4 outColor;
void main() {
  // Curved chevron: the area between two parabolas.
  float x = vP.x + vP.y * vP.y * 0.9;
  float w = fwidth(x);
  float shape = smoothstep(0.02 - w, 0.02 + w, x) * (1.0 - smoothstep(0.52 - w, 0.52 + w, x));
  shape *= 1.0 - smoothstep(0.78, 0.86, abs(vP.y));
  outColor = vec4(vec3(0.97, 0.96, 0.91), 1.0) * shape * uAlpha;
}
`,Qt=640,$t=17,en=84,tn=54,nn=class{layer;atlas=new Kt;count=0;constructor(e){this.layer=new Bt({vertexShader:Jt,fragmentShader:Yt,uniforms:{uAtlas:{value:this.atlas.texture}},layout:[[`aBox`,4],[`aUv`,4],[`aAlpha`,1]],capacity:Qt,order:e})}update(e,t,n){this.count=0;let r=t.width/2/t.zoom,i=t.height/2/t.zoom,a=en/t.zoom,o=tn/t.zoom;for(let s=0;s<e.length;s+=1){let c=e[s],l=c.r*t.zoom;if(l<$t||c.alpha===0||Math.abs(c.x-t.x)>r+c.r||Math.abs(c.y-t.y)>i+c.r||rn(e,s))continue;let u=Math.min(1,(l-$t)/5+.25),d=n.names?n.nameOf(c.playerId):``,f=n.mass&&l>24;if(d){let e=this.atlas.name(d),t=Math.min(c.r*.62,c.r*1.75/e.aspect,a),n=f?c.y-t*.16:c.y;if(this.push(c.x,n,t,e,u),f){let e=Math.min(c.r*.4,o),n=Math.min(c.r*.36,t*.36+e*.5);this.pushNumber(c.mass,c.x,c.y+n,e,u)}}else f&&this.pushNumber(c.mass,c.x,c.y,Math.min(c.r*.62,a),u)}this.layer.commit(this.count)}pushNumber(e,t,n,r,i){let a=Math.max(0,Math.floor(e)),o=1;for(let e=a;e>=10;e=Math.floor(e/10))o+=1;let s=r*.36,c=t+(o-1)/2*s;for(let e=0;e<o;e+=1)this.push(c,n,r,this.atlas.digits[a%10],i*.92),a=Math.floor(a/10),c-=s}push(e,t,n,r,i){if(this.count>=Qt)return;let{data:a,stride:o}=this.layer,s=this.count*o;a[s]=e,a[s+1]=t,a[s+2]=n*r.aspect/2,a[s+3]=n/2,a[s+4]=r.u0,a[s+5]=r.v0,a[s+6]=r.u1,a[s+7]=r.v1,a[s+8]=i,this.count+=1}dispose(){this.layer.dispose(),this.atlas.dispose()}};function rn(e,t){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=t.x-n.x,a=t.y-n.y;if(i*i+a*a<t.r*t.r)return!0}return!1}var an=`
in vec2 corner;
uniform vec4 uView; // center x, y, half extents in world units
out vec2 vWorld;
void main() {
  vWorld = uView.xy + corner * uView.zw;
  gl_Position = vec4(corner.x, -corner.y, 1.0, 1.0);
}
`,on=`
precision highp float;
in vec2 vWorld;
uniform vec4 uView;
uniform float uWorldSize;
uniform float uPixel; // world units per device pixel
uniform float uTime;
out vec4 outColor;
${qt}

float dust(vec2 p, float cell, float size) {
  vec2 id = floor(p / cell);
  vec2 offset = vec2(hash21(id), hash21(id + 17.3)) * 0.8 + 0.1;
  float d = length(p - (id + offset) * cell);
  float r = size * (0.4 + hash21(id + 5.1));
  return (1.0 - smoothstep(r - uPixel, r + uPixel, d)) * hash21(id + 9.7);
}

void main() {
  float size = uWorldSize;
  vec2 fromCenter = (vWorld - size * 0.5) / size;
  float centerDistance = length(vWorld - size * 0.5);

  vec3 color = mix(vec3(0.052, 0.078, 0.190), vec3(0.030, 0.042, 0.118), smoothstep(0.05, 0.75, length(fromCenter)));

#ifdef RICH_SURFACE
  vec2 deep = (vWorld - uView.xy * 0.30) / 900.0;
  float cloud = valueNoise(deep) * 0.6 + valueNoise(deep * 2.3 + 7.0) * 0.4;
  color += vec3(0.020, 0.050, 0.105) * smoothstep(0.35, 0.95, cloud);
  color += vec3(0.055, 0.020, 0.060) * smoothstep(0.55, 1.0, valueNoise(deep * 0.8 + 31.0));
  color += vec3(0.30, 0.38, 0.62) * dust(vWorld - uView.xy * 0.45, 210.0, 2.4) * 0.45;
#endif

  // Contours every 250 units, a stronger one every 1000.
  float step1 = 250.0;
  float c = abs(fract(centerDistance / step1 - 0.5) - 0.5) * step1;
  float line = 1.0 - smoothstep(uPixel * 0.4, uPixel * 1.5, c);
  float major = step(abs(fract(centerDistance / 1000.0 + 0.5) - 0.5) * 1000.0, step1 * 0.5);
  color += vec3(0.16, 0.24, 0.50) * line * mix(0.20, 0.50, major);

  // Triangular dot lattice; fades out before it turns to noise when zoomed far out.
  float pitch = 125.0;
  vec2 g = vec2(vWorld.x, vWorld.y * 1.1547) / pitch;
  float row = floor(g.y + 0.5);
  vec2 dotAt = vec2(floor(g.x + 0.5 - mod(row, 2.0) * 0.5) + mod(row, 2.0) * 0.5, row);
  float dotDistance = length(vec2(dotAt.x, dotAt.y / 1.1547) * pitch - vWorld);
  float dots = 1.0 - smoothstep(2.2 - uPixel, 2.2 + uPixel, dotDistance);
  color += vec3(0.20, 0.28, 0.54) * dots * 0.75 * (1.0 - smoothstep(2.0, 5.0, uPixel));

  // Signed distance to the wall: positive outside.
  vec2 edge = abs(vWorld - size * 0.5) - size * 0.5;
  float wall = length(max(edge, 0.0)) + min(max(edge.x, edge.y), 0.0);
  if (wall > 0.0) {
    float hatch = abs(fract((vWorld.x + vWorld.y) / 56.0) - 0.5) * 56.0;
    float stripes = 1.0 - smoothstep(9.0 - uPixel, 9.0 + uPixel, hatch);
    color = vec3(0.016, 0.022, 0.060) + vec3(0.050, 0.030, 0.050) * stripes * exp(-wall / 420.0);
  }
  float wallLine = 1.0 - smoothstep(max(3.0, uPixel), max(3.0, uPixel) + uPixel * 1.5, abs(wall));
  color += vec3(1.0, 0.44, 0.30) * exp(-abs(wall) / 46.0) * 0.26;
  color = mix(color, vec3(1.0, 0.62, 0.45), wallLine);

  // Hide banding in the dark gradient.
  color += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(color, 1.0);
}
`,sn=`
in vec2 corner;
in vec4 aShape;  // x, y, radius, seed
in vec4 aColor;  // rgb, alpha
in vec4 aState;  // own, danger, edible, protected
uniform float uZoom; // device pixels per world unit
out vec2 vP;
out vec4 vColor;
out vec4 vState;
out float vSeed;
out float vPixel;
${R}
void main() {
  float radiusPx = max(aShape.z * uZoom, 0.5);
  float extent = 1.3 + 9.0 / radiusPx;
  vP = corner * extent;
  vColor = aColor;
  vState = aState;
  vSeed = aShape.w;
  vPixel = 1.0 / radiusPx;
  gl_Position = projectWorld(aShape.xy + corner * extent * aShape.z);
}
`,cn=`
precision highp float;
in vec2 vP;
in vec4 vColor;
in vec4 vState;
in float vSeed;
in float vPixel;
uniform float uTime;
uniform float uWobble;
out vec4 outColor;

const vec3 LIGHT = vec3(-0.46, -0.60, 0.655);
const vec3 CHALK = vec3(0.97, 0.96, 0.91);
const vec3 DANGER = vec3(1.0, 0.27, 0.22);
const vec3 EDIBLE = vec3(0.45, 1.0, 0.72);

float band(float d, float center, float halfWidth) {
  return 1.0 - smoothstep(halfWidth - vPixel * 0.5, halfWidth + vPixel, abs(d - center));
}

void main() {
  float angle = atan(vP.y, vP.x);
  float phase = vSeed * 40.0;
  float wave = sin(angle * 5.0 + uTime * 2.1 + phase) * 0.55
             + sin(angle * 3.0 - uTime * 1.5 + phase * 1.7) * 0.45;
  vec2 q = vP / (1.0 + wave * 0.008 * uWobble);
  float d = length(q);
  float body = 1.0 - smoothstep(1.0 - vPixel, 1.0 + vPixel * 0.35, d);

  float inside = min(d, 1.0);
  float z = sqrt(1.0 - inside * inside);
  vec3 n = vec3(q, z);
  vec3 base = vColor.rgb;

  // Broad studio lighting from the upper left, never falling to black.
  float light = dot(n, LIGHT) * 0.5 + 0.5;
  vec3 shade = base * vec3(0.40, 0.36, 0.50);
  vec3 lit = mix(base, vec3(1.0), 0.10);
  vec3 color = mix(shade, lit, smoothstep(0.22, 0.97, light));

#ifdef RICH_SURFACE
  // A slow ribbon inside the glass, bent by the curvature.
  float turn = phase + uTime * 0.07;
  mat2 spin = mat2(cos(turn), -sin(turn), sin(turn), cos(turn));
  vec2 s = spin * (q / (z * 0.75 + 0.55));
  float ribbon = sin(s.x * 2.6 + sin(s.y * 2.1 + phase) * 1.5);
  float ribbonMask = smoothstep(0.1, 1.0, ribbon) * z * smoothstep(0.02, 0.10, 1.0 / (vPixel * 160.0));
  color = mix(color, mix(base * 1.12, vec3(1.0), 0.16), ribbonMask * 0.42);
#endif

  // Light leaking through at the far side, then the fresnel rim.
  float bounce = pow(max(0.0, dot(n, normalize(vec3(0.62, 0.72, 0.18)))), 3.0);
  color += base * bounce * 0.42;
  float fresnel = pow(1.0 - z, 3.0);
  vec3 rim = mix(base, vec3(1.0), 0.45);
  rim = mix(rim, DANGER * 1.15, vState.y * 0.95);
  rim = mix(rim, EDIBLE, vState.z * 0.75);
  color = mix(color, rim, fresnel * 0.72);

  // Window-like highlight plus a pin point.
  vec2 h = (q - vec2(-0.40, -0.50)) * mat2(0.78, 0.62, -0.62, 0.78);
  float gloss = 1.0 - smoothstep(0.55, 1.0, length(h / vec2(0.17, 0.30)));
  color = mix(color, vec3(1.0), gloss * 0.62);
  color = mix(color, vec3(1.0), pow(max(0.0, dot(n, normalize(LIGHT + vec3(0.0, 0.0, 1.0)))), 14.0) * 0.16);

  // Around the body: soft light, and the marks that carry information.
  float glow = exp(-max(d - 1.0, 0.0) * 9.0) * (1.0 - body);
  vec3 halo = base * glow * 0.30;
  float haloAlpha = glow * 0.12;

  // Relative to the radius, within pixel limits: visible on small spheres, slim on huge ones.
  float ringHalf = clamp(0.017, vPixel * 1.1, vPixel * 2.4);
  float ownRing = band(d, 1.0 + ringHalf + clamp(0.045, vPixel * 2.4, vPixel * 6.0), ringHalf) * vState.x;
  float dangerRing = band(d, 1.0 + clamp(0.035, vPixel * 2.5, vPixel * 6.0), clamp(0.012, vPixel * 0.8, vPixel * 1.8)) * vState.y * 0.8;
  float shieldAt = 1.0 + clamp(0.15, vPixel * 7.0, vPixel * 15.0);
  float dashes = smoothstep(-0.15, 0.05, sin(angle * 9.0 + uTime * 2.4));
  float shield = band(d, shieldAt, clamp(0.02, vPixel * 1.2, vPixel * 2.2)) * dashes * vState.w;

  vec3 premultiplied = halo * (1.0 - body) + color * body;
  float alpha = max(body, haloAlpha);
  premultiplied = mix(premultiplied, CHALK, ownRing);
  premultiplied = mix(premultiplied, DANGER, dangerRing);
  premultiplied = mix(premultiplied, vec3(0.55, 0.88, 1.0), shield);
  alpha = max(alpha, max(ownRing, max(dangerRing, shield)));
  outColor = vec4(premultiplied, alpha) * vColor.a;
}
`,ln=`
in vec2 corner;
in vec4 aShape;  // x, y, radius, seed (+2 when rich)
in vec4 aTint;   // rgb, birth time
uniform float uZoom;
uniform float uTime;
uniform float uMotion;
out vec2 vP;
out vec3 vColor;
out float vRich;
out float vPixel;
out float vPhase;
${R}
void main() {
  vRich = step(1.5, aShape.w);
  vPhase = fract(aShape.w) * 6.2832;
  float grown = clamp((uTime - aTint.w) * 3.0, 0.0, 1.0);
  grown = grown * (2.0 - grown);
  float breathe = 1.0 + 0.07 * uMotion * sin(uTime * 2.2 + vPhase);
  float radius = max(aShape.z * breathe * grown, 0.01);
  float radiusPx = max(radius * uZoom, 0.5);
  float extent = mix(1.9, 2.5, vRich) + 2.0 / radiusPx;
  vP = corner * extent;
  vColor = aTint.rgb;
  vPixel = 1.0 / radiusPx;
  vec2 drift = vec2(cos(uTime * 0.7 + vPhase), sin(uTime * 0.9 + vPhase * 2.0)) * 2.5 * uMotion;
  gl_Position = projectWorld(aShape.xy + drift + corner * extent * radius);
}
`,un=`
precision highp float;
in vec2 vP;
in vec3 vColor;
in float vRich;
in float vPixel;
in float vPhase;
uniform float uTime;
out vec4 outColor;

void main() {
  float d = length(vP);
  float body = 1.0 - smoothstep(1.0 - vPixel, 1.0 + vPixel * 0.4, d);
  float z = sqrt(max(0.0, 1.0 - d * d));
  float light = clamp(dot(vec3(vP, z), vec3(-0.46, -0.60, 0.655)) * 0.5 + 0.5, 0.0, 1.0);
  vec3 base = mix(vColor, vec3(1.0, 0.97, 0.88), vRich * 0.55);
  vec3 color = mix(base * 0.55, mix(base, vec3(1.0), 0.28), light);
  float spark = 1.0 - smoothstep(0.10, 0.42, length(vP - vec2(-0.34, -0.40)));
  color = mix(color, vec3(1.0), spark * 0.75);

  float glow = exp(-max(d - 1.0, 0.0) * mix(4.2, 2.6, vRich)) * (1.0 - body);
  vec3 light3 = vColor * glow * mix(0.32, 0.62, vRich);

  float turn = vPhase + uTime * 0.6;
  mat2 spin = mat2(cos(turn), -sin(turn), sin(turn), cos(turn));
  vec2 o = spin * vP * vec2(1.0, 2.6);
  float orbit = 1.0 - smoothstep(0.10, 0.10 + vPixel * 2.6, abs(length(o) - 1.75));
  float front = step(0.0, (spin * vP).y);
  orbit *= vRich * max(1.0 - body, front);

  vec3 premultiplied = mix(light3 + color * body, mix(vColor, vec3(1.0), 0.65), orbit);
  outColor = vec4(premultiplied, max(max(body, orbit), glow * 0.10));
}
`,dn=`
in vec2 corner;
in vec4 aShape;  // x, y, radius, seed
in vec4 aTint;   // rgb, unused
uniform float uZoom;
out vec2 vP;
out vec3 vColor;
out float vPixel;
out float vPhase;
${R}
void main() {
  float radiusPx = max(aShape.z * uZoom, 0.5);
  float extent = 1.35 + 2.0 / radiusPx;
  vP = corner * extent;
  vColor = aTint.rgb;
  vPixel = 1.0 / radiusPx;
  vPhase = aShape.w * 6.2832;
  gl_Position = projectWorld(aShape.xy + corner * extent * aShape.z);
}
`,fn=`
precision highp float;
in vec2 vP;
in vec3 vColor;
in float vPixel;
in float vPhase;
uniform float uTime;
out vec4 outColor;

void main() {
  float d = length(vP);
  float outer = 1.0 - smoothstep(1.0 - vPixel, 1.0 + vPixel * 0.4, d);
  float hole = 1.0 - smoothstep(0.36 - vPixel, 0.36 + vPixel, d);
  float tube = (d - 0.68) / 0.32;
  float z = sqrt(max(0.0, 1.0 - tube * tube));
  vec2 dir = vP / max(d, 0.001);
  float light = clamp(dot(vec3(dir * tube, z), vec3(-0.46, -0.60, 0.655)) * 0.5 + 0.5, 0.0, 1.0);
  vec3 color = mix(vColor * 0.42, mix(vColor, vec3(1.0), 0.25), light);
  float angle = atan(vP.y, vP.x) + vPhase + uTime * 1.2;
  color = mix(color, vec3(1.0), smoothstep(0.93, 1.0, cos(angle * 3.0)) * 0.35 * z);
  float body = outer * (1.0 - hole);
  float glow = exp(-max(d - 1.0, 0.0) * 6.0) * (1.0 - outer);
  vec3 core = vec3(0.03, 0.05, 0.13) * hole * 0.8;
  outColor = vec4(color * body + core + vColor * glow * 0.22, max(max(body, hole * 0.8), glow * 0.08));
}
`,pn=`
in vec2 corner;
in vec4 aShape;  // x, y, radius, alpha
in vec4 aTint;   // rgb, kind
uniform float uZoom;
out vec2 vP;
out vec4 vColor;
out float vKind;
out float vPixel;
${R}
void main() {
  float radiusPx = max(aShape.z * uZoom, 0.5);
  float extent = 1.1 + 2.0 / radiusPx;
  vP = corner * extent;
  vColor = vec4(aTint.rgb, aShape.w);
  vKind = aTint.w;
  vPixel = 1.0 / radiusPx;
  gl_Position = projectWorld(aShape.xy + corner * extent * aShape.z);
}
`,mn=`
precision highp float;
in vec2 vP;
in vec4 vColor;
in float vKind;
in float vPixel;
out vec4 outColor;

void main() {
  float d = length(vP);
  if (vKind < 0.5) {
    float mote = exp(-d * d * 4.0) * (1.0 - smoothstep(0.9, 1.0, d));
    outColor = vec4(mix(vColor.rgb, vec3(1.0), mote * 0.45) * mote, mote * 0.35) * vColor.a;
  } else if (vKind < 1.5) {
    float width = 0.05 * vColor.a + vPixel * 1.5;
    float ring = 1.0 - smoothstep(width * 0.4, width, abs(d - 1.0 + width));
    outColor = vec4(mix(vColor.rgb, vec3(1.0), 0.3) * ring, ring * 0.6) * vColor.a * 0.8;
  } else {
    float body = 1.0 - smoothstep(1.0 - vPixel, 1.0 + vPixel * 0.4, d);
    outColor = vec4(mix(vColor.rgb, vec3(1.0), 0.35 * (1.0 - d)) * body, body) * vColor.a;
  }
}
`,hn=1024,gn=1024,_n=1024,vn={high:2,low:1},z=[[`aShape`,4],[`aTint`,4]],yn=class{canvas;stats=new Nt;gl;scene=new ce;camera=new ne(-1,1,-1,1,-1,1);shared={uTime:{value:0},uZoom:{value:1},uMotion:{value:1},uWobble:{value:1}};background;pointer;cells;pellets;effects;labels;food;foodSource=null;governor=new Lt;quality=`high`;width=1;height=1;constructor(e){this.canvas=e,this.gl=new de({canvas:e,antialias:!1,alpha:!1,depth:!1,powerPreference:`high-performance`}),this.gl.setClearColor(527652,1),this.gl.sortObjects=!0,this.background=new p(Vt(),N({vertexShader:an,fragmentShader:on,uniforms:{uTime:this.shared.uTime,uView:{value:[0,0,1,1]},uWorldSize:{value:1},uPixel:{value:1}}})),this.background.renderOrder=0,this.food=this.createFoodLayer(1),this.pellets=this.createLayer(dn,fn,z,gn,2),this.effects=this.createLayer(pn,mn,z,_n,2.5),this.cells=this.createLayer(sn,cn,[[`aShape`,4],[`aColor`,4],[`aState`,4]],hn,3),this.pointer=new p(Vt(),N({vertexShader:Xt,fragmentShader:Zt,uniforms:{uPointer:{value:[0,0,1,0]},uSize:{value:1},uAlpha:{value:0}}})),this.pointer.renderOrder=5,this.labels=new nn(6);for(let e of[this.background,this.pointer])e.frustumCulled=!1;this.scene.add(this.background,this.pellets.mesh,this.cells.mesh,this.effects.mesh,this.pointer,this.labels.layer.mesh),this.applyQuality()}createLayer(e,t,n,r,i){return new Bt({vertexShader:e,fragmentShader:t,uniforms:{...this.shared},layout:n,capacity:r,order:i})}createFoodLayer(e){let t=this.createLayer(ln,un,z,e,1);return this.scene.add(t.mesh),t}get info(){let{render:e,memory:t}=this.gl.info;return{calls:e.calls,triangles:e.triangles,geometries:t.geometries,textures:t.textures}}get pixelRatio(){return this.gl.getPixelRatio()}setQuality(e){e!==this.quality&&(this.quality=e,this.governor.reset(),this.applyQuality())}applyQuality(){for(let e of[this.background.material,this.cells.mesh.material])e.defines=this.quality===`high`?{RICH_SURFACE:1}:{},e.needsUpdate=!0;this.applySize()}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.applySize()}applySize(){let e=Math.min(window.devicePixelRatio||1,vn[this.quality]);this.gl.setPixelRatio(Math.max(.5,e*this.governor.scale)),this.gl.setSize(this.width,this.height,!1)}render(e,t,n,r,i){this.stats.push(r),this.governor.push(r)&&this.applySize();let a=this.pixelRatio;this.shared.uTime.value=n/1e3,this.shared.uZoom.value=t.zoom*a,this.shared.uMotion.value=+!i.reducedMotion,this.shared.uWobble.value=+!i.reducedMotion;let o=t.width/2/t.zoom,s=t.height/2/t.zoom;this.camera.left=-o,this.camera.right=o,this.camera.top=-s,this.camera.bottom=s,this.camera.position.set(t.x,t.y,0),this.camera.updateProjectionMatrix();let{uniforms:c}=this.background.material,l=c.uView.value;l[0]=t.x,l[1]=t.y,l[2]=o,l[3]=s,c.uWorldSize.value=e.worldSize,c.uPixel.value=1/(t.zoom*a),this.updateFood(e.food),this.updatePellets(e),this.updateCells(e);let u=Math.min(e.effects.count,_n);this.effects.data.set(e.effects.data.subarray(0,u*8)),this.effects.commit(u),this.updatePointer(i.pointer,t),this.labels.update(e.cells,t,i.labels),this.gl.render(this.scene,this.camera)}updateFood(e){if(e!==this.foodSource){this.foodSource=e;let t=e.data.length/8;t>this.food.capacity&&(this.scene.remove(this.food.mesh),this.food.dispose(),this.food=this.createFoodLayer(t)),e.dirtyFrom=0,e.dirtyTo=e.count-1}let t=Math.min(e.dirtyTo+1,e.count);if(e.dirtyFrom<t){let n=e.dirtyFrom*8;this.food.data.set(e.data.subarray(n,t*8),n),this.food.upload(e.dirtyFrom,t)}e.markClean(),this.food.setCount(e.count)}updatePellets(e){let{data:t,stride:n}=this.pellets,r=Math.min(e.ejecta.length,gn);for(let i=0;i<r;i+=1){let r=e.ejecta[i],a=S(r.color),o=i*n;t[o]=r.x,t[o+1]=r.y,t[o+2]=r.r,t[o+3]=r.seed,t[o+4]=a[0],t[o+5]=a[1],t[o+6]=a[2],t[o+7]=0}this.pellets.commit(r)}updateCells(e){let{data:t,stride:n}=this.cells,r=Math.max(0,e.cells.length-hn),i=0;for(let a=r;a<e.cells.length;a+=1){let r=e.cells[a],o=S(r.color),s=i*n;t[s]=r.x,t[s+1]=r.y,t[s+2]=r.r,t[s+3]=r.seed,t[s+4]=o[0],t[s+5]=o[1],t[s+6]=o[2],t[s+7]=r.alpha,t[s+8]=+!!r.own,t[s+9]=+(r.threat===T.Danger),t[s+10]=+(r.threat===T.Edible),t[s+11]=+!!r.protected,i+=1}this.cells.commit(i)}updatePointer(e,t){if(this.pointer.visible=e!==null&&e.alpha>.01,!e)return;let{uniforms:n}=this.pointer.material,r=Math.max(9/t.zoom,Math.min(e.r*.24,20/t.zoom)),i=e.r+Math.max(e.r*.1,8/t.zoom)+r*.8,a=n.uPointer.value;a[0]=e.x+e.dirX*i,a[1]=e.y+e.dirY*i,a[2]=e.dirX,a[3]=e.dirY,n.uSize.value=r,n.uAlpha.value=e.alpha}warmUp(){for(let e of this.scene.children)e.visible=!0;this.gl.compile(this.scene,this.camera)}},bn=`big-sphere.settings`,xn=f({nickname:r().max(32).catch(``),volume:a().min(0).max(1).catch(.6),muted:t().catch(!1),quality:e([`high`,`low`]).catch(`high`),showNames:t().catch(!0),showMass:t().catch(!0),reducedMotion:t().nullable().catch(null)});function Sn(e){let t={};try{t=JSON.parse(e??`{}`)}catch{}let n=xn.safeParse(t);return n.success?n.data:xn.parse({})}function Cn(){try{return localStorage.getItem(bn)}catch{return null}}var B=D(()=>Sn(Cn()));B.subscribe(e=>{try{localStorage.setItem(bn,JSON.stringify(e))}catch{}});function wn(){return B.getState().reducedMotion??window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function V(e){let t=document.getElementById(e);if(!t)throw Error(`Missing element #${e}`);return t}function H(e,t){e.textContent!==t&&(e.textContent=t)}function U(e){e.open||e.showModal()}function Tn(){return document.querySelector(`dialog[open]`)!==null}var W={alive:!1,mass:0,score:0,rank:0,playerCount:0,leaderboard:[],canSplit:!1,canEject:!1,splitMinMass:0,ejectMinMass:0,death:null},G=D(()=>W),En=new Intl.NumberFormat(`en-US`,{maximumFractionDigits:0});function K(e){return En.format(Math.floor(e))}function Dn(e){let t=Math.max(0,Math.floor(e/1e3)),n=Math.floor(t/60),r=`${t%60}`.padStart(2,`0`);return n<60?`${n}:${r}`:`${Math.floor(n/60)}:${`${n%60}`.padStart(2,`0`)}:${r}`}var On=700;function kn(e){let t=V(`death`),n=V(`pause`),r=V(`reconnect`),i=V(`settings`),a=V(`play-again`);for(let e of[t,r])e.addEventListener(`cancel`,e=>e.preventDefault()),e.addEventListener(`close`,()=>queueMicrotask(c));a.addEventListener(`click`,e.respawn);for(let t of[`death-menu`,`pause-leave`,`reconnect-leave`])V(t).addEventListener(`click`,e.leave);V(`resume`).addEventListener(`click`,()=>n.close()),V(`pause-settings`).addEventListener(`click`,e.openSettings);let o,s=()=>{let e=G.getState().death;e&&!t.open&&(n.close(),i.close(),H(V(`death-title`),e.killerName?`${e.killerName} absorbed you`:`You were absorbed`),H(V(`death-score`),K(e.score)),H(V(`death-mass`),K(e.mass)),H(V(`death-peak`),K(e.peakMass)),H(V(`death-rank`),`${e.rank} of ${e.playerCount}`),H(V(`death-time`),Dn(e.survivedMs)),H(V(`death-kills`),K(e.playersAbsorbed)),U(t),V(`death-title`).focus(),clearTimeout(o),o=setTimeout(()=>{t.open&&!r.open&&a.focus()},On))};function c(){let{phase:e,status:i}=O.getState(),a=e===`game`;a&&G.getState().death?s():t.close(),a&&i===`reconnecting`?U(r):r.close(),a||n.close()}return O.subscribe(c),G.subscribe((e,t)=>{e.death!==t.death&&c()}),{openPause:()=>U(n)}}var An=`http://www.w3.org/2000/svg`;function jn(){let e=document.createElementNS(An,`svg`);e.setAttribute(`class`,`bot-icon`),e.setAttribute(`role`,`img`),e.setAttribute(`aria-label`,`Bot`);let t=document.createElementNS(An,`use`);return t.setAttribute(`href`,`#icon-bot`),e.append(t),e}var Mn=class{root=V(`leaderboard`);list=V(`leaderboard-list`);toggle=V(`leaderboard-toggle`);constructor(){this.setCollapsed(window.matchMedia(`(max-width: 820px), (max-height: 520px)`).matches),this.toggle.addEventListener(`click`,()=>{this.setCollapsed(this.root.dataset.collapsed!==`true`)}),this.toggle.addEventListener(`pointerup`,()=>this.toggle.blur())}setCollapsed(e){this.root.dataset.collapsed=String(e),this.toggle.setAttribute(`aria-expanded`,String(!e))}update(e){for(;this.list.children.length>e.length;)this.list.lastElementChild?.remove();for(;this.list.children.length<e.length;){let e=document.createElement(`li`);e.dataset.testid=`leaderboard-row`;let[t,n,r]=[`rank`,`name`,`score`].map(e=>{let t=document.createElement(`span`);return t.className=e,t});e.append(t,n,jn(),r),this.list.append(e)}e.forEach((e,t)=>{let n=this.list.children[t],[r,i,a,o]=n.children;H(r,String(e.rank)),H(i,e.name),H(o,K(e.score)),a.style.visibility=e.isBot?``:`hidden`,n.dataset.own=String(e.isOwn),n.dataset.apart=String(e.rank>t+1),e.isOwn?n.setAttribute(`aria-current`,`true`):n.removeAttribute(`aria-current`)})}},Nn=110;function Pn(e){let t=V(`hud`),n=V(`hud-mass`),r=V(`hud-score`),i=V(`hud-rank`),a={split:V(`split-button`),eject:V(`eject-button`)},o=new Mn;V(`pause-button`).addEventListener(`click`,e);let s=(e,t,n)=>{e.setAttribute(`aria-disabled`,String(!t)),H(e.querySelector(`.action-need`),`at ${K(n)} mass`)},c=(e,t)=>{H(n,K(e.mass)),H(r,K(e.score)),H(i,e.rank>0?`${e.rank} of ${e.playerCount}`:`-`),s(a.split,e.canSplit,e.splitMinMass),s(a.eject,e.canEject,e.ejectMinMass),e.leaderboard!==t?.leaderboard&&o.update(e.leaderboard)};G.subscribe(c),c(G.getState());let l=()=>{t.hidden=O.getState().phase!==`game`};return O.subscribe(l),l(),{flash(e){let t=a[e];t.dataset.fired=`true`,setTimeout(()=>t.dataset.fired=`false`,Nn)}}}function Fn(e){let t=V(`menu`),n=V(`join-form`),r=V(`nickname`),i=V(`play`),a=V(`play-label`),o=V(`menu-error`),s=Le(Math.random);r.placeholder=s,r.value=B.getState().nickname;let c=()=>{if(i.disabled)return;let t=Pe(r.value);r.value=t,B.setState({nickname:t}),r.blur(),e.play(t||s)};n.addEventListener(`submit`,e=>{e.preventDefault(),c()}),V(`retry`).addEventListener(`click`,c),V(`open-settings`).addEventListener(`click`,e.openSettings);let l=O.getState().phase,u=()=>{let e=O.getState();document.body.dataset.phase=e.phase;let n=e.status===`connecting`;i.disabled=n,H(a,n?e.resuming?`Rejoining`:`Joining`:`Play`),o.hidden=e.error===null,e.error&&(H(V(`menu-error-title`),`${e.error.title}.`),H(V(`menu-error-detail`),e.error.detail)),e.phase===`menu`&&l===`game`&&!t.contains(document.activeElement)&&i.focus({preventScroll:!0}),l=e.phase};O.subscribe(u),u()}var q=132,In=class{context;constructor(){let e=V(`minimap`),t=Math.min(2,window.devicePixelRatio||1);e.width=q*t,e.height=q*t,this.context=e.getContext(`2d`),this.context?.scale(t,t)}draw(e,t,n,r,i,a){let{context:o}=this;if(!o)return;let s=q/e;o.clearRect(0,0,q,q),o.fillStyle=`rgba(13, 20, 52, 0.9)`,o.fillRect(0,0,q,q),o.strokeStyle=`rgba(120, 140, 215, 0.35)`,o.lineWidth=1;for(let e of[1e3,2e3,3e3])o.beginPath(),o.arc(q/2,q/2,e*s,0,Math.PI*2),o.stroke();o.fillStyle=`rgba(248, 246, 238, 0.13)`,o.fillRect((t-r/2)*s,(n-i/2)*s,r*s,i*s),o.beginPath(),o.arc(t*s,n*s,5,0,Math.PI*2),o.fillStyle=a,o.fill(),o.lineWidth=2,o.strokeStyle=`#f8f6ee`,o.stroke()}};function Ln(){let e=V(`settings`),t=V(`set-volume`),n={muted:V(`set-muted`),showNames:V(`set-names`),showMass:V(`set-mass`),reducedMotion:V(`set-motion`)},r=e.querySelectorAll(`input[name="quality"]`),i=()=>{let e=B.getState();t.value=String(e.volume),n.muted.checked=e.muted,n.showNames.checked=e.showNames,n.showMass.checked=e.showMass,n.reducedMotion.checked=wn();for(let t of r)t.checked=t.value===e.quality};t.addEventListener(`input`,()=>{B.setState({volume:t.valueAsNumber,muted:!1}),n.muted.checked=!1});for(let[e,t]of Object.entries(n))t.addEventListener(`change`,()=>B.setState({[e]:t.checked}));for(let e of r)e.addEventListener(`change`,()=>{B.setState({quality:e.value===`low`?`low`:`high`})});return e.addEventListener(`click`,t=>{if(t.target!==e)return;let n=e.getBoundingClientRect();t.clientX>=n.left&&t.clientX<=n.right&&t.clientY>=n.top&&t.clientY<=n.bottom||e.close()}),()=>{i(),U(e)}}function Rn(e){switch(e.status){case`idle`:return`Ready to join`;case`connecting`:return e.resuming?`Rejoining your last game`:`Connecting`;case`connected`:return e.rttMs===null?`Connected`:`Connected, ${Math.round(e.rttMs)} ms`;case`reconnecting`:return`Reconnecting`;case`error`:return`Not connected`}}function zn(){let e=V(`status`),t=t=>{e.dataset.status=t.status,H(e,Rn(t)),e.setAttribute(`aria-live`,t.status===`connected`?`off`:`polite`)};O.subscribe(t),t(O.getState())}var Bn=80,J=16,Y=40,Vn=400,Hn=1e3,Un=100,Wn=class{tickMs;delayMs;offsets=new Float64Array(Y);count=0;offset=0;lastNow=0;lastTick=0;lateSince=-1;lastRender=-1/0;constructor(e,t){this.tickMs=1e3/e,this.delayMs=t}timeOf(e){return e*this.tickMs}onSnapshot(e,t){let n=t-this.timeOf(e),r=n-this.offset>Vn;r?this.lateSince<0&&(this.lateSince=t):this.lateSince=-1;let i=this.count===0||e<this.lastTick||this.offset-n>Un||r&&t-this.lateSince>Hn;this.lastTick=e,i&&(this.lateSince=-1,this.count=0,this.offset=n,this.lastRender=-1/0,this.lastNow=t),this.offsets[this.count%Y]=n,this.count+=1}renderTime(e){let t=Math.min(this.count,Y),n=1/0;for(let e=0;e<t;e+=1)n=Math.min(n,this.offsets[e]);if(t>0){let t=Math.max(0,e-this.lastNow)*.05;this.offset+=Math.max(-t,Math.min(t,n-this.offset))}return this.lastNow=e,this.lastRender=Math.max(this.lastRender,e-this.offset-this.delayMs),this.lastRender}},Gn=class{times=new Float64Array(J);xs=new Float32Array(J);ys=new Float32Array(J);count=0;get startTime(){return this.times[Math.max(0,this.count-J)%J]}reset(){this.count=0}push(e,t,n){let r=(this.count-1)%J;if(this.count>0&&e<=this.times[r])return;let i=this.count%J;this.times[i]=e,this.xs[i]=t,this.ys[i]=n,this.count+=1}sample(e,t){if(this.count===0)return;let n=this.count-1,r=Math.max(0,this.count-J),i=n;for(;i>r&&this.times[i%J]>e;)--i;let a=i,o=Math.min(n,i+1),s=e;if(i===n){if(n===r){t.x=this.xs[n%J],t.y=this.ys[n%J];return}a=n-1,o=n,s=Math.min(e,this.times[n%J]+Bn)}a%=J,o%=J;let c=this.times[o]-this.times[a],l=c>0?Math.max(0,(s-this.times[a])/c):0;t.x=this.xs[a]+(this.xs[o]-this.xs[a])*l,t.y=this.ys[a]+(this.ys[o]-this.ys[a])*l}},Kn=420,qn=128,Jn=class{cells=[];lastError=0;ackSeq=0;config;tickSec;pending=[];nextSeq=1;alpha=0;constructor(e,t){this.config=e,this.tickSec=1/t}get pendingCount(){return this.pending.length}reset(){this.pending.length=0,this.nextSeq=1,this.ackSeq=0}advance(e,t){let n=this.nextSeq;this.nextSeq+=1;let r=this.pending.length>=qn?this.pending.shift():{seq:n,x:0,y:0};return r.seq=n,r.x=e,r.y=t,this.pending.push(r),this.step(e,t),n}step(e,t){for(let e of this.cells)e.prevX=e.x,e.prevY=e.y;Ve(this.cells,e,t,this.tickSec,this.config)}reconcile(e,t){for(this.ackSeq=t;this.pending.length>0&&this.pending[0].seq<=t;)this.pending.shift();let n=new Map(this.cells.map(e=>[e.id,e])),r=[...this.cells];this.cells.length=0;for(let t of e){let e=n.get(t.id),r=e?e.x-e.prevX:0,i=e?e.y-e.prevY:0,a=e??{...t,prevX:0,prevY:0,offsetX:0,offsetY:0,viewX:NaN,viewY:NaN};Object.assign(a,t),a.prevX=t.x-r,a.prevY=t.y-i,this.cells.push(a)}this.cells.sort((e,t)=>e.id-t.id);for(let e of this.pending)this.step(e.x,e.y);this.lastError=0;for(let e of this.cells){let t=e.prevX+(e.x-e.prevX)*this.alpha,n=e.prevY+(e.y-e.prevY)*this.alpha;if(Number.isNaN(e.viewX)){let i=Yn(r,t,n);e.offsetX=i?i.viewX-t:0,e.offsetY=i?i.viewY-n:0}else{let r=e.viewX-e.offsetX-t,i=e.viewY-e.offsetY-n;this.lastError=Math.max(this.lastError,Math.hypot(r,i)),e.offsetX+=r,e.offsetY+=i}Math.hypot(e.offsetX,e.offsetY)>Kn&&(e.offsetX=0,e.offsetY=0),e.viewX=t+e.offsetX,e.viewY=n+e.offsetY}}updateView(e,t){this.alpha=e;let n=Math.exp(-11*t);for(let t of this.cells)t.offsetX*=n,t.offsetY*=n,t.viewX=t.prevX+(t.x-t.prevX)*e+t.offsetX,t.viewY=t.prevY+(t.y-t.prevY)*e+t.offsetY}centroid(e){let t=0,n=0,r=0;for(let e of this.cells)t+=e.mass,n+=e.x*e.mass,r+=e.y*e.mass;return t<=0?!1:(e.x=n/t,e.y=r/t,!0)}};function Yn(e,t,n){let r,i=Kn;for(let a of e){let e=Math.hypot(a.viewX-t,a.viewY-n);e<i&&(r=a,i=e)}return r}var X=.2,Z=.35,Xn=[.96,.95,.9];function Zn(e){return(Math.imul(e,0x9e3779b1)>>>0)%4096/4096}function Qn(e){return e.own?e.r*1.03:e.r}var $n=class{config;predictor;food;effects=new et;cells=[];ejecta=[];tickMs;ownPlayerId;alive=!1;tick=0;ownMass=0;radiusSum;focus;clock;roster;events;cellById=new Map;pelletById=new Map;point={x:0,y:0};constructor(e,t,n){this.config=e.gameplay,this.tickMs=1e3/e.simulationHz,this.ownPlayerId=e.playerId,this.predictor=new Jn(this.config,e.simulationHz),this.clock=new Wn(e.simulationHz,e.interpolationDelayMs),this.food=new tt(this.config),this.roster=t,this.events=n,this.radiusSum=g(this.config.startMass,this.config),this.focus={x:this.config.worldSize/2,y:this.config.worldSize/2}}get worldSize(){return this.config.worldSize}applySnapshot(e,t,n){this.clock.onSnapshot(e.tick,t);let r=this.clock.timeOf(e.tick);this.tick=e.tick,this.applyFood(e,t,n);let i=this.alive;this.alive=e.alive&&e.ownCells.length>0;let a=this.predictor.cells.length;this.predictor.reconcile(e.ownCells,e.ackSeq);for(let t of this.predictor.cells){let n=this.cellById.get(t.id);n||(n=this.addCell(t.id,this.ownPlayerId,!0,t.mass),n.x=t.viewX,n.y=t.viewY,n.shown=!0),n.seenTick=e.tick,n.mass=t.mass,n.protected=e.ownProtected}for(let t of e.cells)this.applyRemote(t,e.tick,r);for(let t of e.removals)this.applyRemoval(t.kind,t,n);for(let t of this.cells)t.seenTick!==e.tick&&t.endsAt===0&&(t.endsAt=r);if(this.applyEjecta(e,r),this.alive&&i&&this.predictor.cells.length>a&&n){this.events.split();let{x:e,y:t}=this.focus;this.effects.ring(e,t,this.radiusSum/this.predictor.cells.length,Xn)}n||this.dropEnded(!0)}applyFood(e,t,n){e.foodReset&&this.food.clear();for(let{index:t,eaterCellId:r}of e.foodRemoves){if(!this.food.remove(t,this.point)||r===0||!n)continue;let e=this.cellById.get(r);if(!e)continue;let i=Ee(t,this.config),a=S(this.food.colorOf(t));this.effects.suck(this.point.x,this.point.y,i,a,e);let o=this.food.isRich(t);o&&this.effects.burst(this.point.x,this.point.y,i,a,6),e.own&&this.events.foodEaten(o)}let r=e.foodReset?0:t/1e3;for(let t of e.foodAdds)this.food.add(t.index,t.x,t.y,r)}addCell(e,t,n,r){let i={id:e,playerId:t,own:n,x:0,y:0,r:g(r,this.config)*(n?Z:1),mass:r,color:this.roster.look(t)?.color??t,threat:T.None,protected:!1,alpha:1,seed:Zn(e),track:new Gn,popX:0,popY:0,shown:!1,seenTick:0,endsAt:0,eaterId:0,eatenFor:-1,eatenX:0,eatenY:0,eatenR:0};return this.cellById.set(e,i),this.cells.push(i),i}applyRemote(e,t,n){let r=this.cellById.get(e.id);r&&r.endsAt!==0&&(r.endsAt=0,r.track.reset()),r??=this.addCell(e.id,e.playerId,!1,e.mass),r.seenTick=t,r.mass=e.mass,r.protected=e.isProtected,r.track.push(n,e.x,e.y)}applyRemoval(e,t,n){if(e===x.EjectaEaten){let e=this.pelletById.get(t.victimId);e&&(e.eaterId=t.eaterCellId),n&&this.cellById.get(t.eaterCellId)?.own&&this.events.ejectaEaten();return}let r=this.cellById.get(t.victimId);if(!r||(r.eaterId=t.eaterCellId,!n))return;let i=this.cellById.get(t.eaterCellId);e===x.Merged?r.own&&this.events.merged():(r.own||i?.own)&&this.events.absorbed(r.mass)}applyEjecta(e,t){for(let n of e.ejecta){let r=this.pelletById.get(n.id);r||(r={id:n.id,x:n.x,y:n.y,r:0,color:n.color,seed:Zn(n.id),track:new Gn,seenTick:0,endsAt:0,eaterId:0},this.pelletById.set(n.id,r),this.ejecta.push(r)),r.endsAt!==0&&(r.endsAt=0,r.track.reset()),r.seenTick=e.tick,r.track.push(t,n.x,n.y)}for(let n of this.ejecta)n.seenTick!==e.tick&&n.endsAt===0&&(n.endsAt=t)}update(e,t,n){let r=this.clock.renderTime(e);this.predictor.updateView(n,t);let i=0,a=0,o=0,s=0,c=0;for(let e of this.predictor.cells){let t=this.cellById.get(e.id);t&&(t.x=e.viewX,t.y=e.viewY),i+=e.viewX*e.mass,a+=e.viewY*e.mass,o+=e.mass,c=Math.max(c,e.mass),s+=g(e.mass,this.config)}this.ownMass=o,o>0&&(this.focus.x=i/o,this.focus.y=a/o,this.radiusSum=s);let l=Math.exp(-9*t),u=E(12,t);for(let e of this.cells)e.eatenFor>=0?this.animateEaten(e,t):(e.own?e.endsAt!==0&&this.finish(e):(this.updateRemote(e,r,l),e.endsAt!==0&&r>=e.endsAt&&this.finish(e)),e.shown&&(e.r+=(g(e.mass,this.config)-e.r)*u),e.color=this.roster.look(e.playerId)?.color??e.color,e.threat=this.threatOf(e,c));this.updateEjecta(r,u),this.dropEnded(!1),this.sortCells(),this.effects.update(t)}updateRemote(e,t,n){if(!e.shown&&t<e.track.startTime)e.alpha=0;else{if(e.track.sample(t,this.point),!e.shown){e.shown=!0,e.alpha=1;let t=this.findParent(e,this.point.x,this.point.y);t&&(e.popX=t.x-this.point.x,e.popY=t.y-this.point.y),(t||e.protected)&&(e.r*=Z)}e.popX*=n,e.popY*=n,e.x=this.point.x+e.popX,e.y=this.point.y+e.popY}}findParent(e,t,n){let r=null,i=420;for(let a of this.cells){if(a===e||a.playerId!==e.playerId||!a.shown)continue;let o=Math.hypot(a.x-t,a.y-n);o<i&&(r=a,i=o)}return r}threatOf(e,t){return e.own||t===0?T.None:De(e.mass,t,0,this.config)?T.Danger:De(t,e.mass,0,this.config)?T.Edible:T.None}finish(e){let t=this.cellById.get(e.eaterId);if(!t||!e.shown){e.alpha=0,e.eatenFor=X;return}e.eatenFor=0,e.eatenX=e.x,e.eatenY=e.y,e.eatenR=e.r,e.protected=!1;let n=S(e.color);t.playerId===e.playerId?this.effects.ring(t.x,t.y,t.r,n):(this.effects.burst(e.x,e.y,e.r,n,10+Math.min(26,e.r/5)),this.effects.ring(e.x,e.y,e.r,n))}animateEaten(e,t){e.eatenFor+=t;let n=Math.min(1,e.eatenFor/X),r=this.cellById.get(e.eaterId);r&&(e.x=e.eatenX+(r.x-e.eatenX)*n*n,e.y=e.eatenY+(r.y-e.eatenY)*n*n),e.r=e.eatenR*(1-n*.8)}updateEjecta(e,t){let n=g(this.config.ejectMass,this.config);for(let r of this.ejecta){if(r.track.sample(e,r),r.r+=(n-r.r)*t,r.endsAt===0||e<r.endsAt)continue;let i=this.cellById.get(r.eaterId);i&&this.effects.suck(r.x,r.y,r.r,S(r.color),i),r.r=-1}}dropEnded(e){let t=0;for(let n of this.cells)n.eatenFor>=X||e&&n.endsAt!==0?this.cellById.delete(n.id):(this.cells[t]=n,t+=1);this.cells.length=t,t=0;for(let n of this.ejecta)n.r<0||e&&n.endsAt!==0?this.pelletById.delete(n.id):(this.ejecta[t]=n,t+=1);this.ejecta.length=t}sortCells(){let{cells:e}=this;for(let t=1;t<e.length;t+=1){let n=e[t],r=Qn(n),i=t-1;for(;i>=0&&Qn(e[i])>r;)e[i+1]=e[i],--i;e[i+1]=n}}},er=3,tr=100,nr=1e3,rr=class{net;roster=new yt;world=null;welcome=null;pointer={x:0,y:0,dirX:1,dirY:0,r:0,alpha:0};sound;input;camera;handlers;aim={x:0,y:0};origin={x:0,y:0};accumulatorMs=0;lastHudMs=0;lastSnapshotMs=0;needsCameraJump=!0;stopped=!1;constructor(e,t,n){this.sound=t.sound,this.input=t.input,this.camera=t.camera,this.handlers=n,G.setState(W,!0),this.net=new Et(e,{onWelcome:e=>this.onWelcome(e),onSnapshot:e=>this.onSnapshot(e),onDeath:e=>this.onDeath(e),onState:e=>this.onState(e),onRtt:e=>{let t=O.getState().rttMs;O.setState({rttMs:t===null?e:t*.6+e*.4})},onDrop:()=>O.setState({status:`reconnecting`,rttMs:null}),onEnd:e=>{this.stopped=!0,n.onEnd(e)}})}onWelcome(e){this.welcome=e,this.world?.ownPlayerId===e.playerId?this.world.predictor.reset():(this.world=new $n(e,this.roster,{foodEaten:e=>this.sound.food(e),absorbed:e=>this.sound.absorb(e),split:()=>this.sound.split(),merged:()=>this.sound.merge(),ejectaEaten:()=>this.sound.food(!1)}),this.needsCameraJump=!0),this.accumulatorMs=0,G.setState({splitMinMass:e.gameplay.splitMinMass,ejectMinMass:e.gameplay.ejectMinMass}),O.setState({phase:`game`,status:`connected`,error:null,resuming:!1})}onSnapshot(e){let{world:t}=this;if(!t)return;let n;try{n=We(e,t.worldSize)}catch{return}let r=t.alive;this.lastSnapshotMs=performance.now(),t.applySnapshot(n,this.lastSnapshotMs,!document.hidden),t.alive&&!r?(this.needsCameraJump=!0,this.accumulatorMs=0,G.setState({alive:!0,death:null}),this.sound.spawn()):!t.alive&&r&&G.setState({alive:!1})}onDeath(e){G.setState({alive:!1,death:e}),this.sound.death()}onState(e){this.roster.update(e)}get isPlaying(){return this.world?.alive===!0&&G.getState().death===null&&!this.stopped}split(){G.getState().canSplit&&(this.net.split(),this.handlers.onActionSent(`split`))}eject(){G.getState().canEject&&(this.net.eject(),this.sound.eject(),this.handlers.onActionSent(`eject`))}respawn(){this.net.respawn()}leave(){this.stopped=!0,this.net.leave(),G.setState(W,!0)}holdStill(){this.world?.alive&&O.getState().status===`connected`&&this.sendTick(this.world,0,0),this.accumulatorMs=0}update(e,t){let{world:n,camera:r}=this;if(!n)return;let i=O.getState().status===`connected`;if(n.alive&&i&&e-this.lastSnapshotMs<nr)for(this.accumulatorMs+=t,this.accumulatorMs>n.tickMs*er&&(this.accumulatorMs=n.tickMs*er);this.accumulatorMs>=n.tickMs;)this.accumulatorMs-=n.tickMs,n.predictor.centroid(this.origin),this.input.sample(r,this.origin,this.reach(n),this.aim),this.sendTick(n,this.aim.x,this.aim.y);let a=Math.min(.1,t/1e3);n.update(e,a,Math.min(1,this.accumulatorMs/n.tickMs)),this.needsCameraJump&&n.alive?(r.jumpTo(n.focus.x,n.focus.y,n.radiusSum),this.needsCameraJump=!1):r.follow(n.focus.x,n.focus.y,n.radiusSum,a),this.updatePointer(n,a),e-this.lastHudMs>=tr&&(this.lastHudMs=e,this.updateHud(n))}sendTick(e,t,n){this.net.sendInput(e.predictor.advance(t,n),t,n)}reach(e){let t=0;for(let n of e.predictor.cells){let r=Math.hypot(n.x-this.origin.x,n.y-this.origin.y),i=e.config.radiusPerSqrtMass*Math.sqrt(n.mass);t=Math.max(t,r+i+20)}return t}updatePointer(e,t){let{pointer:n,aim:r}=this,i=e.cells.findLast(e=>e.own&&e.endsAt===0),a=Math.hypot(r.x,r.y),o=i!==void 0&&this.isPlaying&&a>12;n.alpha+=((o?.85:0)-n.alpha)*Math.min(1,t*10),i&&(n.x=i.x,n.y=i.y,n.r=i.r,a>12&&(n.dirX=r.x/a,n.dirY=r.y/a))}updateHud(e){let t=this.roster.players.find(t=>t.pid===e.ownPlayerId),n=vt(this.roster.players,e.ownPlayerId),{cells:r}=e.predictor,{splitMinMass:i,ejectMinMass:a,maxCells:o}=e.config;G.setState({mass:Math.floor(e.ownMass),score:t?.score??0,rank:n.ownRank,playerCount:n.playerCount,leaderboard:n.rows,canSplit:r.length<o&&r.some(e=>e.mass>=i),canEject:r.some(e=>e.mass>=a)})}},ir=8e3,ar=120,or=class{renderer;camera=new at;game=null;sound=new ge;menuScene=new lt;minimap=new In;input;hud;frameOptions;connector=null;lastFrameMs=0;lastMinimapMs=0;joinId=0;constructor(e){this.renderer=e,this.frameOptions={labels:{names:!0,mass:!0,nameOf:e=>this.game?.roster.look(e)?.name??``},pointer:null,reducedMotion:!1};let t=Ln();Fn({play:e=>void this.play(e),openSettings:t});let n=kn({respawn:()=>this.game?.respawn(),leave:()=>this.leave(),openSettings:t});this.hud=Pn(()=>n.openPause()),zn(),this.input=new _t({surface:e.canvas,joystick:V(`joystick`),splitButton:V(`split-button`),ejectButton:V(`eject-button`)},{isPlaying:()=>this.game?.isPlaying===!0&&!Tn(),split:()=>this.game?.split(),eject:()=>this.game?.eject(),pause:()=>n.openPause()}),this.applySettings(),B.subscribe(()=>this.applySettings()),window.matchMedia(`(prefers-reduced-motion: reduce)`).addEventListener(`change`,()=>this.applySettings());for(let e of[`pointerdown`,`keydown`])window.addEventListener(e,()=>this.sound.unlock(),{passive:!0});document.addEventListener(`click`,e=>{e.target instanceof Element&&e.target.closest(`button, input, label`)&&(e.target.closest(`.action`)||this.sound.click())}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.input.releaseAll(),this.game?.holdStill(),this.sound.suspend()):this.sound.resume()}),new ResizeObserver(()=>this.resize()).observe(e.canvas),this.resize(),e.warmUp()}start(){requestAnimationFrame(e=>{this.lastFrameMs=e,this.frame(e)});try{let e=Ye({VITE_SERVER_URL:`wss://game-api.wolfscatt.com/big-sphere`,VITE_ALLOW_INSECURE_SERVER:void 0,DEV:!1});this.connector=new jt(e.serverUrl)}catch(e){O.setState({status:`error`,error:{title:`This build is not set up correctly`,detail:e instanceof Error?e.message:`The server address is invalid.`}});return}let e=j.read();e&&this.resume(this.connector,e)}applySettings(){let e=B.getState(),t=wn();this.sound.setVolume(e.volume,e.muted),this.renderer.setQuality(e.quality),this.frameOptions.labels.names=e.showNames,this.frameOptions.reducedMotion=t}resize(){let{clientWidth:e,clientHeight:t}=this.renderer.canvas;this.camera.resize(e,t),this.renderer.resize(e,t)}async resume(e,t){let n=++this.joinId;O.setState({status:`connecting`,resuming:!0,error:null});let r=await e.resume(t);n===this.joinId&&(r?this.enter(r):(j.clear(),O.setState({status:`idle`,resuming:!1})))}async play(e){let{connector:t}=this;if(!t||O.getState().status===`connecting`)return;let n=++this.joinId;O.setState({status:`connecting`,resuming:!1,error:null});try{let r=await t.join(e);n===this.joinId?this.enter(r):r.leave(!0)}catch(e){if(n!==this.joinId)return;O.setState({status:`error`,error:Ct(e)})}}enter(e){this.game?.leave();let t=new rr(e,{sound:this.sound,input:this.input,camera:this.camera},{onEnd:e=>{this.game===t&&this.toMenu(e)},onActionSent:e=>this.hud.flash(e)});this.game=t,setTimeout(()=>{this.game!==t||t.welcome||(t.leave(),this.game=null,O.setState({status:`error`,resuming:!1,error:{title:`The server is not answering`,detail:`Try again in a moment.`}}))},ir)}toMenu(e){this.game=null;let t=wt(e);O.setState({phase:`menu`,status:t?`error`:`idle`,error:t,rttMs:null,resuming:!1})}leave(){this.game?.leave(),this.game=null,O.setState({phase:`menu`,status:`idle`,error:null,rttMs:null})}frame=e=>{requestAnimationFrame(this.frame);let t=e-this.lastFrameMs;this.lastFrameMs=e;let{game:n,camera:r,renderer:i,frameOptions:a}=this,o=n?.world;n&&o?(o.effects.density=sr(a.reducedMotion),n.update(e,t),a.pointer=n.pointer,a.labels.mass=B.getState().showMass,i.render(o,r,e,t,a),e-this.lastMinimapMs>ar&&(this.lastMinimapMs=e,this.drawMinimap(n))):(this.menuScene.update(r,Math.min(.1,t/1e3),a.reducedMotion),a.pointer=null,a.labels.mass=!1,i.render(this.menuScene,r,e,t,a))};drawMinimap(e){let{world:t}=e;if(!t)return;let{camera:n}=this;this.minimap.draw(t.worldSize,t.focus.x,t.focus.y,n.width/n.zoom,n.height/n.zoom,$e(e.roster.look(t.ownPlayerId)?.color??t.ownPlayerId))}};function sr(e){return e?.25:B.getState().quality===`low`?.5:1}var Q=V(`fatal`);function cr(e,t){let n=document.createElement(`h2`);n.textContent=e;let r=document.createElement(`p`);r.textContent=t,Q.replaceChildren(n,r),Q.hidden=!1}function lr(){let e=V(`stage`);try{return new yn(e)}catch{return null}}var $=lr();$?($.canvas.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),cr(`The graphics driver was reset`,`Restoring the arena. The game is still running.`)}),$.canvas.addEventListener(`webglcontextrestored`,()=>{Q.hidden=!0}),new or($).start()):cr(`Big Sphere.io needs WebGL 2`,`Turn on hardware acceleration in your browser settings, or open the game in a current version of Chrome, Edge, Firefox or Safari.`);