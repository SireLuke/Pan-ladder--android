"""Compare exact adapter output against a pinned local RGGE-001 Python source.
Usage: python tests/e8_upstream_parity.py /path/to/rgge.py
No network access or third-party packages required.
"""
import hashlib
import importlib.util
import itertools
import json
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
EXPECTED = "73c3e1f89962c6c2e2df02a5fcadb56132687a22"


def main():
    source = Path(sys.argv[1])
    data = source.read_bytes()
    actual = hashlib.sha1(b"blob "+str(len(data)).encode()+b"\0"+data).hexdigest()
    assert actual == EXPECTED, f"Unpinned upstream source: {actual}"
    spec = importlib.util.spec_from_file_location("rgge_pinned", source)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    js = subprocess.check_output(["node", "-e", """
const r=require("./geometry/e8-roots.js").evaluate();
console.log(JSON.stringify({vertices:r.frame.vertices,edges:r.frame.edges}));
"""], cwd=ROOT)
    frame = json.loads(js)
    roots = module.ROOTS
    edges = [[i,j] for (i,a),(j,b) in itertools.combinations(enumerate(roots),2)
             if sum((x-y)**2 for x,y in zip(a,b))==8]
    assert frame["vertices"] == list(map(list,roots))
    assert frame["edges"] == edges
    print(f"PASS upstream blob {actual}: {len(roots)} ordered roots, {len(edges)} ordered edges")


if __name__ == "__main__":
    main()
