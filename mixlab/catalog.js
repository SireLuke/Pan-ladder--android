"use strict";
const MixLab = (function makeEngine(catalog){
 const known=new Map(catalog.map(m=>[m.id,m]));
 const version="mixlab-v1";
 function normalize(ids){if(!Array.isArray(ids)||ids.length>catalog.length||ids.some(id=>typeof id!=="string"||!known.has(id)))throw Error("Unknown module or invalid selection.");return catalog.filter(m=>ids.includes(m.id)).map(m=>m.id)}
 function serialize(ids){return JSON.stringify({schema:version,modules:normalize(ids)},null,2)}
 function parse(raw){if(typeof raw!=="string"||raw.length>16000)throw Error("Invalid or oversized configuration.");const x=JSON.parse(raw);if(!x||x.schema!==version)throw Error("Unsupported configuration version.");return normalize(x.modules)}
 function assess(ids){ids=normalize(ids);const has=(...keys)=>keys.every(k=>ids.includes(k));let checks=[];
 if(has("rgge","fold","arith","vera","embankment"))checks.push("COMPOSE-001 candidate: exact rational RGGE addressing, typed arithmetic payloads and independent integrity baselines.");
 if(has("rgge","dual","qc","qwave"))checks.push("QC-DUAL-RGGE candidate: declare lattice membership, phase units and centered/shifted window controls.");
 if(has("abom","e8"))checks.push("Do not identify V8 semantics with E8 coordinates; require explicit typed mapping.");
 if(has("chronos","qwave"))checks.push("Use logical time and declared frequency; no physical time-control claim.");
 if(has("leech","embankment"))checks.push("Compare classical Golay decoding with matched baselines; no quantum threshold inference.");
 if(has("fghcl","kernel"))checks.push("Current grammar is state-oriented; an operation adapter and resource budgets are required.");
 if(has("arith","fold"))checks.push("Retain original exponent witnesses; finite checks do not establish the full Beal theorem.");
 if(ids.some(id=>known.get(id).group==="Planetary operating system"))checks.push("Use synthetic/public aggregate data, explicit policy assumptions, human oversight and no live resource allocation.");
 return {status:ids.length<2?"Select at least two modules":"Research candidate — compatibility not established",checks,concepts:ids.filter(id=>known.get(id).grade==="concept").length}
 }
 function brief(ids){ids=normalize(ids);if(ids.length<2)throw Error("Select at least two modules.");const selected=ids.map(id=>known.get(id));const a=assess(ids);return "Conjecture hat: cross-analyze "+selected.map(m=>m.name).join(" + ")+" within PAN. Propose hypothetical operations, mathematical compatibility, negative controls and a bounded first experiment. Distinguish implemented prototypes, experiments and concepts; do not infer interoperability. Preserve scope, provenance and maintainer authorization.\n\nCatalog notes:\n"+selected.map(m=>"- "+m.name+" ["+m.grade+"]: "+m.note).join("\n")+"\n\nReview gates:\n"+(a.checks.length?a.checks.map(x=>"- "+x).join("\n"):"- Specify typed interfaces, invariants, negative controls and matched baselines.")+"\n\nNo execution or certification authorized by this brief."}
 return {catalog,normalize,serialize,parse,assess,brief};
})([
  {
    "id": "rgge",
    "name": "RGGE",
    "group": "Geometry & arithmetic",
    "grade": "experiment",
    "note": "Recursive E8 addresses; separation depends on frames and contraction."
  },
  {
    "id": "dual",
    "name": "DUAL",
    "group": "Geometry & arithmetic",
    "grade": "experiment",
    "note": "Finite antipodal and symmetry certificates; scope frozen."
  },
  {
    "id": "e8",
    "name": "E8 / Gosset",
    "group": "Geometry & arithmetic",
    "grade": "experiment",
    "note": "Exact root and shell computations."
  },
  {
    "id": "leech",
    "name": "Leech / Golay",
    "group": "Geometry & arithmetic",
    "grade": "experiment",
    "note": "Lattice and classical coding; not quantum fault tolerance."
  },
  {
    "id": "qc",
    "name": "Quasicrystal",
    "group": "Geometry & arithmetic",
    "grade": "experiment",
    "note": "Finite-shell golden 4+4 projection; not canonical Elser–Sloane."
  },
  {
    "id": "arith",
    "name": "ARITH-GEO / Beal",
    "group": "Geometry & arithmetic",
    "grade": "experiment",
    "note": "Exact arithmetic constraints; full Beal proof not reproduced."
  },
  {
    "id": "moonshine",
    "name": "Moonshine / VOA",
    "group": "Geometry & arithmetic",
    "grade": "experiment",
    "note": "Algebraic research; full Monster construction not assumed."
  },
  {
    "id": "atssc",
    "name": "ATSSC / IGR",
    "group": "Geometry & arithmetic",
    "grade": "experiment",
    "note": "Finite incidence and symmetry research."
  },
  {
    "id": "geolight",
    "name": "GEO-LIGHT",
    "group": "Geometry & arithmetic",
    "grade": "experiment",
    "note": "Coupling and residue templates; scope-specific proof ledger."
  },
  {
    "id": "abom",
    "name": "ABOM V8",
    "group": "Execution & state",
    "grade": "prototype",
    "note": "Exploratory scale, harmonic and occupation model; no unified physical law."
  },
  {
    "id": "janus",
    "name": "Janus Hydra",
    "group": "Execution & state",
    "grade": "prototype",
    "note": "Typed semantic adapters; explicit mappings required."
  },
  {
    "id": "fold",
    "name": "Fold",
    "group": "Execution & state",
    "grade": "experiment",
    "note": "Normalization with retained witnesses; not every fold invertible."
  },
  {
    "id": "chronos",
    "name": "Chronos",
    "group": "Execution & state",
    "grade": "concept",
    "note": "Logical lifecycle model proposed; physical time CPU not built."
  },
  {
    "id": "kernel",
    "name": "Fractal Kernel",
    "group": "Execution & state",
    "grade": "prototype",
    "note": "Bounded seed/delta recursion and state evaluation."
  },
  {
    "id": "fghcl",
    "name": "FGHCL / Abazith",
    "group": "Execution & state",
    "grade": "prototype",
    "note": "Parser-backed V8 state grammar; general operation language proposed."
  },
  {
    "id": "qwave",
    "name": "QWAVE",
    "group": "Execution & state",
    "grade": "prototype",
    "note": "Frequency and time metadata; not quantum dynamics."
  },
  {
    "id": "uhfe",
    "name": "UHFE",
    "group": "Execution & state",
    "grade": "prototype",
    "note": "Formation dynamics; synthetic solver scope."
  },
  {
    "id": "udfe",
    "name": "UDFE",
    "group": "Execution & state",
    "grade": "prototype",
    "note": "Diffusion/decoherence models; synthetic solver scope."
  },
  {
    "id": "naht",
    "name": "NAHT",
    "group": "Execution & state",
    "grade": "concept",
    "note": "History and transport interface; integration unverified."
  },
  {
    "id": "vera",
    "name": "Lemma Vera",
    "group": "Verification & intelligence",
    "grade": "experiment",
    "note": "Proof and provenance validation; composition needs explicit obligations."
  },
  {
    "id": "embankment",
    "name": "Recursive Embankment",
    "group": "Verification & intelligence",
    "grade": "concept",
    "note": "Fault-containment architecture; thresholds and recovery require tests."
  },
  {
    "id": "strata",
    "name": "STRATA",
    "group": "Verification & intelligence",
    "grade": "prototype",
    "note": "Evidence-grade protocol; no automatic certification."
  },
  {
    "id": "council",
    "name": "Research Council",
    "group": "Verification & intelligence",
    "grade": "prototype",
    "note": "Independent benches and maintainer authorization."
  },
  {
    "id": "dual2",
    "name": "Dual²",
    "group": "Verification & intelligence",
    "grade": "prototype",
    "note": "Multi-agent workspace; no assumption of autonomous collaboration."
  },
  {
    "id": "relay",
    "name": "RelayWorks",
    "group": "Verification & intelligence",
    "grade": "prototype",
    "note": "Coordination and transport; integration unverified."
  },
  {
    "id": "library",
    "name": "Library of Alexandria",
    "group": "Verification & intelligence",
    "grade": "concept",
    "note": "Knowledge preservation objective; no permanence guarantee."
  },
  {
    "id": "pillar-0",
    "name": "RAMS",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-1",
    "name": "PAR Economy",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-2",
    "name": "Demurrage",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-3",
    "name": "Stagnation Metric",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-4",
    "name": "Ecology",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-5",
    "name": "Infrastructure",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-6",
    "name": "Resources",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-7",
    "name": "Energy",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-8",
    "name": "Markets",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-9",
    "name": "Governance",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-10",
    "name": "Commons",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-11",
    "name": "Human Dignity",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-12",
    "name": "Population",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-13",
    "name": "Health / Medical",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-14",
    "name": "Education",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-15",
    "name": "Workforce",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-16",
    "name": "Humanitarian",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-17",
    "name": "Risk Detection",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-18",
    "name": "Node Network",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-19",
    "name": "Transparency",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-20",
    "name": "Migration",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-21",
    "name": "Repairability",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-22",
    "name": "Labor Rights",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-23",
    "name": "Cultural Systems",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-24",
    "name": "Epistemic Systems",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-25",
    "name": "Corporate Capture Safeguards",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-26",
    "name": "Anti-genocide",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-27",
    "name": "Food and Water",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-28",
    "name": "Planetary Stability",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-29",
    "name": "Timewealth",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-30",
    "name": "Commons IP",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-31",
    "name": "GEP",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-32",
    "name": "Harm Index",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-33",
    "name": "MicroAI",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-34",
    "name": "Regulation",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-35",
    "name": "Rights",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-36",
    "name": "Anti-trafficking",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-37",
    "name": "Crime",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-38",
    "name": "Modes",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "pillar-39",
    "name": "Quantum",
    "group": "Planetary operating system",
    "grade": "concept",
    "note": "Planetary application or policy family; deployment, data and efficacy not verified here."
  },
  {
    "id": "ladder",
    "name": "PAN Ladder",
    "group": "Interfaces & visualization",
    "grade": "prototype",
    "note": "Synthetic PWA and bounded geometry adapter."
  },
  {
    "id": "observatory",
    "name": "Geometry Observatory",
    "group": "Interfaces & visualization",
    "grade": "prototype",
    "note": "Computation-driven views; preserve source and projection."
  },
  {
    "id": "cymatics",
    "name": "Cymatics",
    "group": "Interfaces & visualization",
    "grade": "experiment",
    "note": "Wave visualization; no inferred physical coupling."
  },
  {
    "id": "dashboard",
    "name": "Planetary Dashboard",
    "group": "Interfaces & visualization",
    "grade": "concept",
    "note": "Planetary application view; live data not assumed."
  },
  {
    "id": "resonance",
    "name": "PAN Resonance",
    "group": "Interfaces & visualization",
    "grade": "prototype",
    "note": "Native music-reactive visualization; device performance unverified."
  }
]);
if(typeof module!=="undefined" && module.exports) module.exports=MixLab;
