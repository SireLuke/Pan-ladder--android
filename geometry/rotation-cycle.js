/* RGGE-001 rotation adapter; source and scope in INTEGRATION_LEDGER.md. */
const cycleFrameAPI = typeof module!=="undefined"&&module.exports ? require("./frame-v1.js") : PANGeometryFrame;
const PANRotationCycle = (function makeCycle(){
  "use strict";
  const source="https://github.com/SireLuke/PANoRAMic.os/blob/f49ffe5fbd8dd7cc22a9f70bad79073687682b5d/experiments/rgge_001/rgge.py";
  const tolerance=1e-12;
  function roots(){
    const a=[];
    for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(const x of [-2,2])for(const y of [-2,2]){const r=Array(8).fill(0);r[i]=x;r[j]=y;a.push(r)}
    for(let m=0;m<256;m++){const r=Array.from({length:8},(_,k)=>(m>>k)&1?1:-1);if(r.filter(x=>x===-1).length%2===0)a.push(r)}
    return a.sort((a,b)=>{for(let k=0;k<8;k++)if(a[k]!==b[k])return a[k]-b[k];return 0});
  }
  const seed=roots();
  function rotate(v,phase,ch=1){
    if(ch!==1&&ch!==-1)throw new RangeError("chirality must be ±1");
    if(!Number.isFinite(phase)||v.length!==8||!v.every(Number.isFinite))throw new RangeError("finite eight-vector and phase required");
    const out=[];
    for(let k=0;k<4;k++){const a=ch*phase*(k+1),c=Math.cos(a),s=Math.sin(a),x=v[2*k],y=v[2*k+1];out.push(c*x-s*y,s*x+c*y)}
    return out;
  }
  const norm2=v=>v.reduce((a,b)=>a+b*b,0);
  function evaluate({winding=1,angleDegrees=0,chirality=1}={}){
    if(!Number.isInteger(winding)||Math.abs(winding)>8||!Number.isFinite(angleDegrees)||angleDegrees<0||angleDegrees>360||![1,-1].includes(chirality))throw new RangeError("winding −8…8, angle 0…360, chirality ±1 required");
    const phase=winding*angleDegrees*Math.PI/180,turn=winding*2*Math.PI;
    let closure=0,normDrift=0;
    const vertices=seed.map(r=>{
      const v=rotate(r,phase,chirality),end=rotate(r,turn,chirality);
      closure=Math.max(closure,Math.hypot(...end.map((x,i)=>x-r[i])));
      normDrift=Math.max(normDrift,Math.abs(norm2(v)-8));
      return v;
    });
    const frame=cycleFrameAPI.validate({schema:cycleFrameAPI.schema,dimension:8,units:"doubled E8 root coordinates",coordinates:"ordered Cartesian axes; four oriented coordinate planes",source:{url:source,revision:"f49ffe5fbd8dd7cc22a9f70bad79073687682b5d",attribution:"PANoRAMic.os RGGE-001 contributors"},parameters:{winding,angleDegrees,chirality},vertices,edges:[]});
    const points=cycleFrameAPI.project2(frame,[[.5,0,.5,0,.5,0,.5,0],[0,.5,0,.5,0,.5,0,.5]]);
    return {frame,schema:"pan.geometry.rgge-rotation-cycle/v1",source,winding,angleDegrees,chirality,rootCount:seed.length,projection:"orthonormal 8D→2D (even/odd coordinate sums / 2)",points,closureResidual:closure,normSquaredDrift:normDrift,tolerance,passed:closure<=tolerance&&normDrift<=tolerance};
  }
  return {roots,rotate,evaluate,tolerance,source};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=PANRotationCycle;
