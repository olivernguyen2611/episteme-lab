(()=>{
const $=id=>document.getElementById(id), knee=!!$('case23'), id=knee?'GS02':'GS01', key='episteme.23e.'+id, src=window.sourceE
const box=document.createElement('div')
box.className='desk'
box.innerHTML=`<small>EPISTEME &nbsp; / &nbsp; 2.3E &nbsp; · &nbsp; ${id} &nbsp; / &nbsp; HỌC THỬ</small>
<h2>${knee?'Gãy mâm chày':'Độ cứng chống uốn'}</h2>
<div class="tools"><button id="toPDF">Đọc bản gốc</button><button id="toLab">Thực nghiệm</button><button id="toTest">Ôn cách quãng</button></div>
<details id="eQuiz"><summary>Nhớ lại và vận dụng</summary><p id="due"></p><div id="schedule"></div><div id="challenge"></div></details>
<details><summary>Nhật ký và sao lưu · ${id}</summary><p>Xuất nhật ký E của bài này cùng bản lưu cũ để đối chiếu. Khi nhập chỉ hợp nhất sự kiện E theo ID, giữ nguyên trạng thái bài đang học. GS-02 có thể khôi phục ca nếu ca hiện tại trống. Không nhập thông tin bệnh nhân.</p><button id="backupE">Xuất JSON</button><label>Nhập nhật ký E <input type="file" id="restoreE" accept=".json"></label><div id="logE"></div></details><p role="status" id="noticeE"></p>`
document.querySelector('main').prepend(box)
const jump=x=>$(x).scrollIntoView({block:'center'})
$('toPDF').onclick=()=>jump('mapE')
$('toLab').onclick=()=>jump(knee?'viewer':'gsStage')
$('toTest').onclick=()=>{$('eQuiz').open=true;jump('schedule')}
const map=document.createElement('div')
map.id='mapE';map.className='desk'
map.innerHTML=`<b>${src.name} · ${src.total} trang PDF</b><p>${knee?'Mâm chày · PDF 1–12, trang in 447–458. Trang 12 giao với phần thân xương.':'Chọn lọc cơ học uốn. Số trang in chưa xác định.'} Các mốc dưới đây đã đối chiếu với sách ngày 30/12/2026. Chưa rà hết mệnh đề và hình. Diễn giải và mô phỏng là phần bổ sung.</p><select aria-label="Mốc kiến thức" id="markE"></select><button id="openE">Mở trang</button> <a id="backE">Đến bài học</a><details><summary>Phiên bản và phạm vi</summary>SHA-256 · ${src.hash}<p>Chỉ đọc tại máy. Trình duyệt có thể bỏ qua lệnh chuyển trang, khi đó mở tab riêng và nhập số trang PDF.</p></details>`
$('pdf').before(map)
let mark=$('markE'), show=p=>knee?pdfPage(p):showPDF(p)
src.rows.forEach(([p,ku,title,target],i)=>{
 mark.add(new Option(ku+' · '+title+' — PDF '+p,i))
 let b=document.createElement('button');b.textContent='↗ '+ku+' · PDF '+p;b.onclick=()=>{mark.value=i;mark.onchange();$('openE').click();jump('mapE')};$(target).append(b)
})
mark.onchange=()=>{$('backE').href='#'+src.rows[mark.value][3]};mark.onchange()
$('openE').onclick=()=>show(src.rows[mark.value][0])
let input=$('pdf'), old=input.onchange, ticket=0
input.onchange=async()=>{
 const n=++ticket,f=input.files[0],status=$('pdfStatus')
 if(knee){if(pdfURL)URL.revokeObjectURL(pdfURL);pdfURL=null}else{if(pdfUrl)URL.revokeObjectURL(pdfUrl);pdfUrl=''}
 $(knee?'pdfFrame':'reader').removeAttribute('src');$(knee?'pdfLink':'pdfOpen').hidden=true
 status.textContent='Đang kiểm tra phiên bản…'
 try{
 if(!f||f.size!==src.size)throw Error()
 const h=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await f.arrayBuffer())),v=>v.toString(16).padStart(2,'0')).join('')
 if(n!==ticket)return
 if(h!==src.hash)throw Error()
 old();$('openE').click();status.textContent='Đúng bản · '+src.name+' · SHA-256 khớp'
 }catch{if(n===ticket)status.textContent='Không xác minh được. Chọn đúng bản '+src.name+' trong trình duyệt hỗ trợ SHA-256.'}
}
const msg=t=>$('noticeE').textContent=t
let events=[],blocked=false
function valid(a){return Array.isArray(a)&&a.every(e=>e&&typeof e.uid==='string'&&e.rev===1&&e.lesson===id&&Number.isSafeInteger(e.at)&&e.at>0&&e.at<8640000000000000&&typeof e.item==='string'&&['seen','answer','rubric','case','prediction','reflection'].includes(e.kind)&&typeof e.text==='string'&&typeof e.assisted==='boolean')}
try{let a=JSON.parse(localStorage.getItem(key)||'[]');if(!valid(a))throw Error();events=a}catch{blocked=true;msg('Không thể đọc kho lưu. Chỉ làm trong phiên này, hãy xuất JSON.')}
function persist(){
 try{if(blocked)throw Error();localStorage.setItem(key,JSON.stringify(events))}catch{msg('Chưa ghi được. Hãy xuất JSON trước khi đóng.')}
 let l=$('logE');l.replaceChildren()
 for(let e of events.slice(-15).reverse()){let p=document.createElement('p');p.textContent=new Date(e.at).toLocaleString('vi-VN')+' · '+e.item+' / '+e.kind+' '+e.text.slice(0,220);l.append(p)}
 schedule()
}
window.recordE=(item,kind,text,assisted=false,extra={})=>{
 if(kind==='prediction'||kind==='case')assisted=assisted||events.some(e=>e.kind===kind&&e.item===item);events.push({uid:crypto.randomUUID(),lesson:id,rev:1,at:Date.now(),item,kind,text,assisted,...extra});persist()
}
$('backupE').onclick=()=>{
 let legacy={}
 try{for(let k of knee?['episteme.gs02.v23d','episteme.gs02.v23d.case']:['episteme-gs01-v23c','episteme-gs01-v23c-lab','episteme-gs01-v23c-recall'])legacy[k]=localStorage.getItem(k)}catch{}
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({schema:'EL23E/1',lesson:id,events,legacy})],{type:'application/json'}));a.download=id+'-23E.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
$('restoreE').onchange=async e=>{
 try{let f=e.target.files[0];if(!f||f.size>5e6)throw Error()
 let j=JSON.parse(await f.text());if(j.schema!=='EL23E/1'||j.lesson!==id||!valid(j.events))throw Error()
 let m=new Map(events.map(e=>[e.uid,e]))
 for(let a of j.events){if(m.has(a.uid)&&JSON.stringify(m.get(a.uid))!==JSON.stringify(a))throw Error();m.set(a.uid,a)}
 if(confirm('Thêm '+(m.size-events.length)+' sự kiện. Giữ dữ liệu hiện tại?')){if(knee)window.restoreCaseE(j.legacy?.['episteme.gs02.v23d.case']);events=[...m.values()].sort((a,b)=>a.at-b.at);$('challenge').replaceChildren();msg('Đã hợp nhất.');persist()}
 }catch{msg('Tệp sai bài, sai cấu trúc, xung đột ID hoặc vượt 5 MB. Không nhập.')}finally{e.target.value=''}
}
const tasks=knee?[
 ['T03','Vì sao hai ca có cùng độ lún vẫn có thể khác chiến lược đánh giá?','Xem vị trí mảnh và bờ sau|Xét trục và mô mềm|Tránh dùng một con số để quyết định',4],
 ['T06','Ca C giả lập có mảnh sau trong, da phỏng nước, tưới máu hiện còn. Cần làm rõ gì trước khi chọn đường tiếp cận?','Đối chiếu CT với vị trí mảnh|Đánh giá da và diễn biến mạch, thần kinh, khoang|Không mặc định đường trước ngoài',8],
 ['T07','Ca D giả lập có cả mảnh bờ tách và vùng lún. Sau khi nâng vùng lún, còn câu hỏi cơ học nào chưa giải quyết?','Phân biệt lún với trượt mảnh bờ|Giải thích vai trò riêng của nâng đỡ dưới sụn và chống trượt|Không kết luận đủ vững từ sơ đồ',11]
]:[
 ['B-I','Dời hai dải nhỏ bằng nhau từ khoảng cách y sang 2y đối xứng qua trục trung hòa. Phần đóng góp của chúng thay đổi thế nào?','Nêu y²dA|Tăng bốn lần nếu trục giữ nguyên|Không suy ra toàn bộ I tăng bốn lần',6],
 ['B-EI','Cho cùng vật liệu và bề rộng. Giảm chiều dày chữ nhật từ 6 xuống 3 mm. Hãy suy ra EI mới so với cũ.','I = bt³/12 theo trục đã chọn|E không đổi nên EI còn 1/8|Không đánh đồng độ cứng với tải phá hủy',6],
 ['B-I','Khoan lỗ đồng tâm d/D = 0,6 trong thanh tròn. So sánh phần diện tích và I còn lại với thanh đặc.','Diện tích còn 64%|I còn 87,04% do phụ thuộc lũy thừa bốn|Giữ đường kính ngoài và xét trục qua tâm',6]
]
function schedule(){
 const first=events.find(e=>e.item==='D0.1'&&e.kind==='answer'),now=Date.now(),bad=events.some(e=>e.at>now)
 $('due').textContent=bad?'Kiểm tra lại đồng hồ thiết bị.':'Mốc tính từ khi nộp D0. Mở câu đã tính là xem. Tự chấm, chưa xác nhận thành thạo.'
 let s=$('schedule');s.replaceChildren()
 ;[0,1,7].forEach((d,i)=>{
 let b=document.createElement('button'),item='D'+d+'.1',seen=events.some(e=>e.item===item),due=first&&first.at+d*86400000
 b.disabled=!!d&&(!first||now<due||bad)
 b.textContent='D'+d+(b.disabled?(due?' · '+new Date(due).toLocaleString('vi-VN'):' · khóa'):seen?' · luyện lại':' · mở câu mới')
 b.onclick=()=>{
 let [ku,q,r,p]=tasks[i],a=$('challenge')
 recordE(item,'seen',ku,seen,{ku})
 a.innerHTML=`<h3>${ku} · ${q}</h3><textarea aria-label="Câu trả lời" rows="4"></textarea><label><input type="checkbox"> Đã xem gợi ý hoặc tài liệu</label><button>Nộp và xem tiêu chí</button>`
 let t=a.querySelector('textarea'),cb=a.querySelector('input'),submit=a.querySelector('button')
 submit.onclick=()=>{
 if(!t.value.trim())return t.focus()
 let help=seen||cb.checked
 recordE(item,'answer',t.value,help,{ku,delayDays:d});submit.disabled=t.disabled=cb.disabled=true
 let form=document.createElement('div')
 form.innerHTML='<p>Tự đánh dấu ý đã giải thích. Bỏ trống ý sai hoặc còn thiếu.</p>'+r.split('|').map(x=>'<label><input type="checkbox"> '+x+'</label><br>').join('')+'<button>Lưu tự đánh giá</button> <button>Đọc lại PDF '+p+'</button>'
 a.append(form);form.lastChild.onclick=()=>{show(p);jump('mapE')}
 form.querySelector('button').onclick=function(){recordE(item,'rubric',[...form.querySelectorAll('input')].map(x=>x.checked?'đạt':'ôn lại').join(' / '),help,{ku});this.disabled=true;this.textContent='Đã ghi nhận'}
 }}
 s.append(b)
 })
}
persist();setInterval(schedule,60000)
})()
if(document.getElementById('gsStage')){
 const by=x=>document.getElementById(x)
 by('gsStage').insertAdjacentHTML('beforebegin','<div class="desk"><b>So sánh hai dải cùng diện tích</b><p>Chọn lần lượt hai vị trí. Trước khi đọc biểu đồ, thử giải thích vì sao khoảng cách đến trục lại được bình phương.</p><button id="nearE">1 · Gần trục</button><button id="farE">2 · Sát biên</button><button id="tubeE">3 · Ống rỗng</button><p id="stripNote"></p></div>')
 for(let k of ['nearE','farE'])by(k).onclick=()=>{
 document.querySelector('[data-gsmode=strips]').click()
 let s=by('gsSelect');s.value=k==='nearE'?s.max/2:s.max;s.dispatchEvent(new Event('input'))
 by('stripNote').textContent='Dải '+s.value+' / '+s.max+' · Đối chiếu tỷ lệ đóng góp trên biểu đồ phía dưới.'
 }
 by('tubeE').onclick=()=>{let s=by('gsShape');s.value='hollow';s.dispatchEvent(new Event('change'));by('stripNote').textContent='Giữ D cố định, tăng d/D. So sánh phần diện tích mất đi với phần I mất đi.'}
}
