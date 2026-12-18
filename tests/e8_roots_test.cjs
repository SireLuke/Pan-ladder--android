"use strict";
const assert = require("node:assert/strict");
const E8 = require("../geometry/e8-roots.js");
const r = E8.evaluate();
const {vertices, edges} = r.frame;
const norm2 = v => v.reduce((s,x) => s+x*x,0);
const set = new Set(vertices.map(String));
assert.equal(vertices.length,240);
assert.equal(set.size,240);
assert.ok(vertices.every(v => v.length===8 && v.every(Number.isInteger) && norm2(v)===8));
assert.ok(vertices.every(v => set.has(v.map(x=>-x).toString())));
assert.equal(r.antipodalPairs,120);
assert.equal(r.edgeCount,6720);
assert.equal(edges.length,6720);
const edgeSet = new Set(edges.map(String));
assert.equal(edgeSet.size,edges.length);
const degrees = Array(240).fill(0);
let comparisons=0;
for(let i=0;i<240;i++) for(let j=i+1;j<240;j++){
  // Independent distance criterion, comparing every pair including non-edges.
  const d=norm2(vertices[i].map((x,k)=>x-vertices[j][k]));
  assert.equal(edgeSet.has([i,j].toString()),d===8);
  assert.ok(d>=8);
  if(d===8){degrees[i]++;degrees[j]++;}
  comparisons++;
}
assert.ok(degrees.every(x=>x===56));
assert.deepEqual(r.degrees,degrees);

const expected={all:[240,6720],integer:[112,1344],"half-integer":[128,1792]};
let projectionCases=0;
for(const [family,[n,e]] of Object.entries(expected)){
  for(const showEdges of [true,false]){
    for(const projection of ["fourier","coordinate"]){
      const allAxes=projection==="fourier"?[[0,1]]:
        Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>[i,j]))
          .flat().filter(([i,j])=>i!==j);
      for(const axes of allAxes){
        const q=E8.evaluate({family,showEdges,projection,axes});
        assert.equal(q.rootCount,240);assert.equal(q.edgeCount,6720);
        assert.equal(q.selectedRootCount,n);assert.equal(q.selectedEdgeCount,e);
        assert.equal(q.frame.edges.length,showEdges?e:0);
        assert.equal(q.points.length,n);
        q.frame.vertices.forEach((v,i)=>{
          const familyOf=v.every(x=>Math.abs(x)===1)?"half-integer":"integer";
          assert.equal(q.families[i],familyOf);
          assert.ok(family==="all" || family===familyOf);
          assert.ok(norm2(q.points[i])<=8+1e-12);
          if(projection==="coordinate")assert.deepEqual(q.points[i],axes.map(k=>v[k]));
          else {
            const a=(v[0]-v[4])/2+(v[1]-v[3]-v[5]+v[7])*Math.SQRT1_2/2;
            const b=(v[2]-v[6])/2+(v[1]+v[3]-v[5]-v[7])*Math.SQRT1_2/2;
            assert.ok(Math.abs(q.points[i][0]-a)<1e-12 && Math.abs(q.points[i][1]-b)<1e-12);
          }
        });
        assert.ok(q.frame.edges.every(([i,j])=>i<j &&
          norm2(q.frame.vertices[i].map((x,k)=>x-q.frame.vertices[j][k]))===8));
        projectionCases++;
      }
    }
  }
}
const invalid=[{axes:[0,0]},{axes:[1,8]},{axes:[0,.5]},{axes:null},
  {axes:[0]},{showEdges:"false"},{projection:"fake"},{family:"fake"}];
for(const args of invalid)assert.throws(()=>E8.evaluate(args),RangeError);
// Callers cannot mutate cached coordinates/adjacency.
r.frame.vertices[0][0]=999;r.frame.edges[0][0]=999;
assert.ok(E8.evaluate().frame.vertices.every(v=>norm2(v)===8));
assert.deepEqual(E8.evaluate().frame.edges[0],[0,1]);
console.log(JSON.stringify({roots:240,edges:6720,degree:56,antipodalPairs:120,
  pairComparisons:comparisons,projectionCases,invalidControls:invalid.length,families:expected}));
