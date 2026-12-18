"use strict";
// Exercise the exact browser scripts in an isolated DOM/Canvas test double.
// This is not a rendering, layout or installed-PWA test.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.join(__dirname,"..");
const html = fs.readFileSync(path.join(root,"geometry/e8-roots.html"),"utf8");
const ids = [...html.matchAll(/id="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length);
const nodes=Object.fromEntries(ids.map(id=>[id,{id,value:"",checked:false,options:[],hidden:false,
  add(opt){this.options.push(opt);if(this.options.length===1)this.value=String(opt.value);},
  addEventListener(type,fn){this[type]=fn;}}]));
nodes.projection.value="fourier";nodes.family.value="all";nodes.edges.checked=true;
let marks=0,segments=0;
const ctx={clearRect(){marks=0;segments=0;},beginPath(){},arc(){marks++;},moveTo(){},
  lineTo(){segments++;},stroke(){},fill(){}};
Object.assign(nodes.plot,{width:720,height:720,getContext:()=>ctx});
const sandbox=vm.createContext({document:{getElementById:id=>nodes[id]},Option:class{
  constructor(label,value){this.label=label;this.value=String(value);}
}});
for(const [,src] of html.matchAll(/<script defer src="([^"]+)"/g)){
  vm.runInContext(fs.readFileSync(path.join(root,"geometry",src),"utf8"),sandbox,{filename:src});
}
assert.equal(nodes["root-count"].textContent,240);
assert.equal(nodes["edge-count"].textContent,"6,720");
assert.equal(nodes.degree.textContent,56);
assert.match(nodes.result.textContent,/Drawn edges: 6,720/);
assert.equal(marks,241);assert.equal(segments,6722);
nodes.family.value="integer";nodes.family.change();
assert.match(nodes.result.textContent,/Selected roots: 112/);
assert.match(nodes.result.textContent,/Selected graph edges: 1,344/);
assert.equal(marks,113);assert.equal(segments,1346);
nodes.edges.checked=false;nodes.edges.change();
assert.match(nodes.result.textContent,/Drawn edges: 0/);assert.equal(segments,2);
nodes.family.value="half-integer";nodes.family.change();
assert.equal(marks,129);assert.match(nodes.result.textContent,/Selected graph edges: 1,792/);
nodes.projection.value="coordinate";nodes.projection.change();
assert.equal(nodes.axes.hidden,false);
nodes["axis-x"].value="1";nodes["axis-x"].change();
assert.notEqual(nodes["axis-x"].value,nodes["axis-y"].value);
nodes.edges.checked=true;nodes.edges.change();
assert.equal(segments,1794);
nodes.family.value="invalid";nodes.family.change();
assert.match(nodes.result.textContent,/Display error/);assert.equal(marks,0);
console.log("PASS E8 browser-script DOM/Canvas mock: initialization, family filters, edge toggle, distinct coordinates, error state");
