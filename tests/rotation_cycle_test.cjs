const api=require("../geometry/rotation-cycle.js");
const check=function check(api){
  const assert=(v,m)=>{if(!v)throw Error(m)};
  const close=(a,b)=>Math.abs(a-b)<1e-12;
  const rs=api.roots();assert(rs.length===240&&new Set(rs.map(String)).size===240,"roots");
  assert(rs.every(r=>r.reduce((s,x)=>s+x*x,0)===8),"norm");
  const v=[1,2,3,4,5,6,7,8], expected=[-2,1,-3,-4,6,-5,7,8];
  assert(api.rotate(v,Math.PI/2).every((x,i)=>close(x,expected[i])),"quarter-turn independent fixture");
  assert(api.rotate(v,Math.PI/2,-1).every((x,i)=>close(x,[2,-1,-3,-4,-6,5,7,8][i])),"negative chirality fixture");
  let maxClosure=0,maxNorm=0,cases=0;
  for(let w=-8;w<=8;w++)for(const ch of [-1,1])for(const angle of [0,1,45,90,137.5,180,270,359,360]){
    const r=api.evaluate({winding:w,angleDegrees:angle,chirality:ch});assert(r.passed&&r.points.length===240&&r.points.flat().every(Number.isFinite),"case");
    maxClosure=Math.max(maxClosure,r.closureResidual);maxNorm=Math.max(maxNorm,r.normSquaredDrift);cases++;
  }
  for(const invalid of [{winding:9},{winding:1.5},{angleDegrees:NaN},{angleDegrees:361},{chirality:0}]){
    let rejected=false;try{api.evaluate(invalid)}catch(e){rejected=e instanceof RangeError}assert(rejected,"invalid parameter accepted");
  }
  return {cases,maxClosure,maxNorm,rootCount:rs.length,negativeControls:5};
};
console.log(JSON.stringify(check(api)));
