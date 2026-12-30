from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':390,'height':844});p.set_default_timeout(3500);errors=[]
 p.on('pageerror',lambda e:(errors.append(str(e)),print('ERR',e)))
 p.on('dialog',lambda d:d.accept())
 for i in [1,2]:
  p.goto(Path(f'E/GS0{i}_2.3E_Offline.html').resolve().as_uri())
  ev=p.evaluate
  def click(s):ev('(s)=>document.querySelector(s).click()',s)
  print(i,ev('[document.body.scrollWidth,innerWidth,typeof recordE]'))
  p.set_input_files('#pdf','tibia.pdf' if i==1 else 'inputs/chap1.pdf')
  assert 'Không' in p.inner_text('#pdfStatus')
  p.set_input_files('#pdf','inputs/chap1.pdf' if i==1 else 'tibia.pdf')
  p.wait_for_function("document.querySelector('#pdfStatus').textContent.includes('khớp')")
  click('#toTest');click('#schedule button');p.fill('#challenge textarea','test');click('#challenge button');click('#challenge div button')
  assert ev("document.querySelector('#schedule button:nth-child(2)').disabled")
  with p.expect_download() as d:click('#backupE')
  file=d.value.path()
  p.reload();p.set_input_files('#restoreE',file);p.wait_for_timeout(300)
  print(p.inner_text('#noticeE'),ev("document.querySelector('#logE').childElementCount"))
  ev("Date.now=()=>new Date().getTime()+86401000;recordE('qa','seen','clock')")
  assert not ev("document.querySelector('#schedule button:nth-child(2)').disabled")
  if i==1:
   click('#nearE');click('#farE');print(p.inner_text('#stripNote'));click('#tubeE');print(ev('document.getElementById("gsShape").value'))
  else:
   click('#cChoices button');assert ev('document.getElementById("cNext").disabled');click('#cRetry');click('#cChoices button:nth-child(2)');click('#cNext');print(p.inner_text('#cStep'))
   for ans in [2,0,1,0,2,1,2]:
    click("#cChoices button:nth-child("+str(ans+1)+")");click("#cNext")
   print(p.inner_text("#cScore"));assert "8/8" in p.inner_text("#cScore")
   with p.expect_download() as d:click("#backupE")
   saved=d.value.path();ev("localStorage.clear()");p.reload();p.set_input_files("#restoreE",saved);p.wait_for_timeout(400);assert "8/8" in p.inner_text("#cScore")
   ev("Date.now=()=>new Date().getTime()+7*86400000+10000;recordE('qa','seen','week')");assert not ev("document.querySelector('#schedule button:last-child').disabled")
   click('[data-fpred]');ev("document.getElementById('whyE').value='test'");click('#fApply');print(p.inner_text('#fFeedback'))
   click('#toLab');p.wait_for_timeout(800);click('#kNext');click('#kNext');p.wait_for_timeout(500);print(p.inner_text('#kRender'),p.inner_text('#compassE'),ev('document.querySelector(".stage svg")?.textContent'))
   click('#kFree');click('#kReturn');print(ev('GS02Explorer.getState()'))
 assert not errors
