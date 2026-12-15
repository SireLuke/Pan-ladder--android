const frameAPI=require("../geometry/frame-v1.js");
const cycle=require("../geometry/rotation-cycle.js");
const checkFrame=(frameAPI,cycle)=>{
 const assert=(v,m)=>{if(!v)throw Error(m)};
 let count=0,max=0;
 for(const winding of [-8,0,1,8])for(const chirality of [-1,1])for(const angleDegrees of [0,37,90,360]){
  const r=cycle.evaluate({winding,chirality,angleDegrees});
  assert(r.frame.dimension===8&&r.frame.vertices.length===240&&r.frame.edges.length===0,"frame shape");
  for(let i=0;i<240;i++){
   const v=r.frame.vertices[i],expected=[(v[0]+v[2]+v[4]+v[6])/2,(v[1]+v[3]+v[5]+v[7])/2];
   for(let j=0;j<2;j++)max=Math.max(max,Math.abs(expected[j]-r.points[i][j]));
   assert(Math.abs(v.reduce((s,x)=>s+x*x,0)-8)<1e-12,"8D norm");
  }count++;
 }
 assert(max<1e-12,"legacy projection parity");
 const frame=cycle.evaluate().frame;
 let rejected=0;
 for(const bad of [{...frame,dimension:7},{...frame,edges:[[0,240]]},{...frame,vertices:[[NaN]]},{...frame,source:{}}]){
  try{frameAPI.validate(bad)}catch(e){if(e instanceof RangeError)rejected++}
 }
 try{frameAPI.project2(frame,[Array(8).fill(0),Array(8).fill(0)])}catch(e){if(e instanceof RangeError)rejected++}
 assert(rejected===5,"negative controls");
 return {count,max,rejected};
};
console.log(JSON.stringify(checkFrame(frameAPI,cycle)));
