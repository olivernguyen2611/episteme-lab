from pathlib import Path
import re,base64
for i in [1,2]:
 gs=Path(f'app/GS0{i}')
 s=(gs/'index.html').read_text()
 s=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (gs/m[1]).read_text().replace('</script','<\\/script')+'</script>',s)
 s=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>'+ (gs/m[1]).read_text()+'</style>',s)
 s=re.sub(r'src="(\.\./assets/[^"<>]+\.png)"',lambda m:'src="data:image/png;base64,'+base64.b64encode((gs/m[1]).read_bytes()).decode()+'"',s)
 s=s.replace('../index.html','app/index.html').replace('../GS01/index.html','GS01_2.3E_Offline.html').replace('../GS02/index.html','GS02_2.3E_Offline.html')
 Path(f'GS0{i}_2.3E_Offline.html').write_text(s)
