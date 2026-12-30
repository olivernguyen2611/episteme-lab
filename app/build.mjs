import {build} from 'esbuild'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
const buf=fs.readFileSync('assets/knee_R_010_region.glb')
for(const id of ['bar','knee'])await build({entryPoints:['core/visualization/viewer.js'],bundle:true,minify:true,globalName:'LabEngine',outfile:'vendor/'+id+'.js',define:{MODEL:JSON.stringify(id==='bar'?'':buf.toString('base64')),HASH:JSON.stringify(createHash('sha256').update(buf).digest('hex'))}})
