"""Create display-only surface partitions; no cap, no fracture solver."""
from pathlib import Path
import trimesh as tm, numpy as np, json, base64, hashlib
root=Path(__file__).resolve().parents[2]
p=root/'assets/knee_R_010_region.glb'; sc=tm.load(p,force='scene',process=False)
assert all(np.allclose(v['transform'],np.eye(4)) for v in sc.graph.to_flattened().values())
bones={k:tm.Trimesh(vertices=v.vertices*1000,faces=v.faces,process=False) for k,v in sc.geometry.items()}
t=bones['Tibia_R']
def cut(m,axis,coord,sign):
    n=np.zeros(3); n[axis]=sign; o=np.zeros(3);o[axis]=coord
    return m.slice_plane(o,n,cap=False)
def both(m,a,c):return cut(m,a,c,1),cut(m,a,c,-1)
prox,shaft=both(t,1,-38); medial,lat=both(prox,0,-8); inner,rim=both(lat,0,-23); sunk,base=both(inner,1,-13)
main=tm.util.concatenate([shaft,medial,base]); parts={'Body':main,'Split':rim,'Depression':sunk}
assert all(len(m.faces)>0 for m in parts.values())
assert abs(sum(m.area for m in parts.values())/t.area-1)<1e-6

def b64(a,d):return base64.b64encode(np.asarray(a,dtype=d).tobytes()).decode()
data={k:{'v':b64(m.vertices,'<f4'),'f':b64(m.faces,'<u4'),'vertices':len(m.vertices),'triangles':len(m.faces)} for k,m in {**bones,**parts}.items()}
(root/'core/gs02/mesh-data.js').write_text('window.GS02MeshData='+json.dumps(data,separators=(',',':'))+';\n')
report={'source_sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'units':'display mm (GLB meters x 1000)','plane_cuts_mm':{'proximal_y':-38,'medial_x':-8,'rim_x':-23,'depression_y':-13},'original_area_mm2':t.area,'partition_area_mm2':sum(m.area for m in parts.values()),'parts':{k:{'triangles':len(m.faces),'bounds':m.bounds.tolist(),'area':m.area} for k,m in parts.items()},'limitations':'No caps; open surfaces; idealized plane partitions on a real CT-derived surface, not actual fracture, not anatomical segmentation or validated orientation.'}
(root/'assets/mesh_derivation_23d.json').write_text(json.dumps(report,indent=2));print(json.dumps(report,indent=2))
