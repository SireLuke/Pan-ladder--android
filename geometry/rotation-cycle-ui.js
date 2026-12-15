"use strict";
const by=id=>document.getElementById(id);
function render(){
  const result=by("result"),canvas=by("plot"),ctx=canvas.getContext("2d");
  try{
    if(!by("w").value.trim())throw Error("Enter an integer winding.");
    const a=Number(by("a").value);by("av").textContent=String(a);
    const r=PANRotationCycle.evaluate({winding:Number(by("w").value),angleDegrees:a,chirality:Number(by("ch").value)});
    if(ctx){
      const w=canvas.width,h=canvas.height,s=Math.min(w,h)/6.5;
      ctx.clearRect(0,0,w,h);ctx.strokeStyle="#31465a";ctx.beginPath();ctx.moveTo(w/2,0);ctx.lineTo(w/2,h);ctx.moveTo(0,h/2);ctx.lineTo(w,h/2);ctx.stroke();
      ctx.fillStyle="#79efb5";for(const [x,y] of r.points){ctx.beginPath();ctx.arc(w/2+s*x,h/2-s*y,3,0,2*Math.PI);ctx.fill();}
    }
    result.textContent=[r.schema,"Roots: "+r.rootCount,"Full-turn max 8D Euclidean residual: "+r.closureResidual.toExponential(6),"Current-angle max squared-norm drift: "+r.normSquaredDrift.toExponential(6),"Tolerance: "+r.tolerance,(r.passed?"PASS":"FAIL")+" (numerical diagnostic)",r.projection,ctx?"":"Canvas unavailable; numerical results remain valid."].filter(Boolean).join("\n");
  }catch(e){if(ctx)ctx.clearRect(0,0,canvas.width,canvas.height);result.textContent="Input or computation error: "+e.message;}
}
let frame=0;function queue(){if(frame)cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{frame=0;render()});}
for(const id of ["w","a","ch"])by(id).addEventListener("input",queue);
render();
