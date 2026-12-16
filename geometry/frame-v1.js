/* Portable bounded geometry frame v1. No DOM or audio dependencies. */
const PANGeometryFrame = (() => {
  "use strict";
  const schema="pan.geometry.frame/v1";
  function validate(frame){
    const {dimension,vertices,edges,units,coordinates,source,parameters}=frame;
    if(frame.schema!==schema || !Number.isInteger(dimension)||dimension<1||dimension>24||
      !Array.isArray(vertices)||vertices.length>4096||
      !vertices.every(v=>Array.isArray(v)&&v.length===dimension&&v.every(Number.isFinite))||
      !Array.isArray(edges)||edges.length>16384||
      !edges.every(e=>Array.isArray(e)&&e.length===2&&e.every(i=>Number.isInteger(i)&&i>=0&&i<vertices.length))||
      ![units,coordinates,source?.revision,source?.url,source?.attribution].every(s=>typeof s==="string"&&s.length)||
      !parameters||typeof parameters!=="object"||Array.isArray(parameters))
      throw new RangeError("Invalid bounded geometry frame");
    return frame;
  }
  function project2(frame,axes){
    validate(frame);
    if(!Array.isArray(axes)||axes.length!==2||!axes.every(v=>Array.isArray(v)&&v.length===frame.dimension&&v.every(Number.isFinite)))throw new RangeError("Invalid projection axes");
    const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
    if(Math.abs(dot(axes[0],axes[0])-1)>1e-12||Math.abs(dot(axes[1],axes[1])-1)>1e-12||Math.abs(dot(axes[0],axes[1]))>1e-12)throw new RangeError("Projection axes must be orthonormal");
    return frame.vertices.map(v=>axes.map(a=>dot(v,a)));
  }
  return {schema,validate,project2};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=PANGeometryFrame;
