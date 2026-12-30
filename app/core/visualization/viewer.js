import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {registry,names,presets} from './scenes.js'
import {beam} from '../science/beam.mjs'
const buttons=(list,a)=>list.map(s=>'<button type="button" data-'+a+'="'+s+'">'+s+'</button>').join('')
const free=g=>g?.traverse(m=>{m.geometry?.dispose();m.material?.dispose()})
export async function mount(el,spec){
 const isK=spec==='knee',q=s=>el.querySelector(s),stage=q('.stage'),canvas=q('canvas'),img=q('img')
 let scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,2000),renderer,orbit,group,base,ro,paused=false,dead=false,mode=spec,view,rot=false,F=30,hidden=new Set(),span,target,mark=false,step=0
 const abort=new AbortController(),opt={signal:abort.signal}
 function draw(){if(renderer&&!paused&&!dead)renderer.render(scene,camera)}
 function size(){let w=stage.clientWidth,h=stage.clientHeight;if(!w||!h||!span||!renderer)return
 renderer.setPixelRatio(Math.min(devicePixelRatio,w<650?1.5:2));renderer.setSize(w,h,false)
 let z=Math.max(span,(mode==='bar'?221:mode==='split'?148:130)*h/w)/2
 Object.assign(camera,{left:-z*w/h,right:z*w/h,top:z,bottom:-z});camera.updateProjectionMatrix();draw()}
 function pose(s){
 view=s;const vec=new T.Vector3(...presets[s]).normalize()
 camera.up.set(0,s==='Từ trên'?0:1,s==='Từ trên'?-1:0)
 camera.position.copy(target).addScaledVector(vec,450);camera.zoom=1;camera.updateProjectionMatrix();orbit.target.copy(target);orbit.update();size();labels()
 }
 function labels(){
 q('.tag').textContent=(mode==='knee'?'Gối phải · 010':mode==='split'?'Schatzker II · Sơ đồ':'Dầm · Võng ×25')+'  /  '+view
 for(let e of el.querySelectorAll('button[data-view],button[data-bone],button[data-mode3],button[data-act="Tô xương chày"]')){
 let d=e.dataset;e.setAttribute('aria-pressed',d.view?view===d.view:d.bone?!hidden.has(d.bone):d.mode3?mode===(d.mode3==='Mẫu CT'?'knee':'split'):mark)}
 }
 function update(){
 if(group){scene.remove(group);if(group!==base)free(group)}
 group=mode==='knee'?base:registry[mode]({rot,F});scene.add(group)
 if(mode==='knee')for(let key in names){let m=base.getObjectByName(key);m.visible=!hidden.has(names[key]);m.material.color.set(mark&&key==='Tibia_R'?0x62c7be:0xeadcc5)}
 q('.bones').hidden=mode!=='knee'
 q('.views').innerHTML=buttons(mode==='knee'?Object.keys(presets):['Trước','Chếch','Từ trên'],'view')+buttons(['−','+','Đặt lại'],'act')
 const top=mode==='knee'&&hidden.has('Đùi')&&hidden.has('Bánh chè')
 span=mode==='bar'?132:mode==='split'?132:top?140:289
 target=new T.Vector3(mode==='knee'?-7:0,mode==='split'?-4:top?-8:0,0)
 q('.desc').innerHTML=mode==='knee'?'<b>Thử tìm phía ngoài của mâm chày.</b> Chọn “Mặt mâm chày”, xác định đầu trên xương mác rồi bật và tắt xương mác để tự kiểm tra.<p>'+Object.values(names).filter(n=>!hidden.has(n)).join(' · ')+' đang hiện. Các đầu thân xương đã được cắt giới hạn vùng xem.</p>':mode==='split'?'<b>Vùng ngoài ở bên trái khi nhìn từ trước.</b> Khối xanh tách ra ngoài. Khối màu vàng thấp hơn mặt trên của khối sáng, biểu diễn phần lún. Hai mũi tên chỉ hướng dịch chuyển minh họa. Sơ đồ hình học độc lập với mẫu 010.':stats()
 labels();size()
 }
 function stats(){
 const r=beam({F,b:rot?4:12,t:rot?12:4})
 return '<b>Tiết diện b × t = '+(rot?'4 × 12':'12 × 4')+' mm</b> · E = 110 GPa · L = 180 mm · F = '+F+' N<p class="stats">'+['I','EI','δ','k','σ max'].map((s,i)=>'<span>'+s+'<b>'+[r.I,r.EI,r.delta,r.k,r.stress][i].toLocaleString('vi-VN',{maximumFractionDigits:4})+'</b>'+['mm⁴','N·mm²','mm','N/mm','MPa'][i]+'</span>').join('')+'</p>'+r.assumptions+'. Trục x dọc thanh, y theo chiều cao t, uốn quanh z. Độ võng trên hình phóng đại 25 lần. '+(rot?'I tăng 9 lần vì t xuất hiện với lũy thừa ba, b với lũy thừa một. Cùng tải, độ võng còn 1/9.':'Thử xoay tiết diện và đối chiếu độ võng khi giữ cùng tải.')
 }
 function setStep(i){step=i;hidden=new Set(i?['Đùi','Bánh chè']:[]);mark=false;update();pose(i?'Từ trên':'Trước')}
 function setMode(m){if(![spec,...(isK?['split']:[])].includes(m))return;mode=m;setStep(m==='knee'?step:0)}
 function setParams(p){if(!isK){F=Math.min(60,Math.max(5,Number(p.F)||30));rot=!!p.rot;q('input').value=F;update()}}
 function reset(){rot=false;F=30;if(!isK)q('input').value=30;setStep(0)}
 function pause(b=true){paused=b;if(!b)draw()}
 function dispose(){dead=true;abort.abort();ro?.disconnect();orbit?.dispose();free(group);if(base!==group)free(base);renderer?.dispose();if(renderer&&!renderer.getContext().isContextLost())renderer.forceContextLoss()}
 function fallback(){rot=false;F=30;
 dispose();el.dataset.status='fallback';canvas.hidden=true;img.hidden=false
 q('.tag').textContent='Ảnh tĩnh · '+(isK?'Gối phải 010 · Trước':'Dầm · Võng ×25')
 q('.hint').textContent='WebGL không khả dụng'
 q('.controls').innerHTML='<button type="button">Thử lại 3D</button>'
 q('.controls button').onclick=()=>location.reload()
 q('.desc').innerHTML=isK?'<b>Nhìn từ trước</b> · Bánh chè nằm trước đầu dưới xương đùi. Xương mác ở phía ngoài xương chày. Đối chiếu mặt mâm chày từ trên ở ảnh dưới. <img style="height:230px;background:#172939" src="../assets/top.png" alt="Mâm chày phải nhìn từ trên, đã ẩn đùi và bánh chè">':stats()+'<p>Xoay 90° ở 30 N → I = 576 mm⁴, δ = '+beam({b:4,t:12}).delta.toFixed(4)+' mm.</p>'
 }
 try{
 renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()},opt)
 orbit=new OrbitControls(camera,canvas);orbit.enablePan=false;orbit.minZoom=.5;orbit.maxZoom=5
 orbit.addEventListener('change',draw);orbit.addEventListener('start',()=>{view='Tự do';labels()})
 scene.add(new T.HemisphereLight(0xf2f7ff,0x939ba8,1.05))
 for(let [x,y,z,p] of [[-5,4,4,2.0],[3,1,-4,1.4],[4,-1,2,.4]]){let l=new T.DirectionalLight(0xffffff,p);l.position.set(x,y,z);scene.add(l)}
 if(isK)base=await registry.knee()
 q('.controls').innerHTML='<div class="strip main3">'+(isK?buttons(['Mẫu CT','Tách và lún'],'mode3'):'<button data-act="Xoay">Xoay tiết diện 90°</button><label>Tải giữa nhịp <input type="range" min="5" max="60" step="5" value="30"></label>')+'</div><div class="strip views"></div><div class="strip bones"><strong>Hiện xương</strong>'+buttons(Object.values(names),'bone')+buttons(['Mặt mâm chày','Tô xương chày'],'act')+'</div>'
 el.addEventListener('click',e=>{
 let d=e.target.dataset,a=d.act
 if(d.view)pose(d.view)
 if(d.mode3)setMode(d.mode3==='Mẫu CT'?'knee':'split')
 if(d.bone){if(hidden.has(d.bone))hidden.delete(d.bone);else if(hidden.size<3)hidden.add(d.bone);else return;update();pose(view in presets?view:'Trước')}
 if(a==='Tô xương chày'){hidden.delete('Chày');mark=!mark;update()}
 if(a==='Mặt mâm chày')setStep(1)
 if(a==='Đặt lại')reset()
 if(a==='Xoay')setParams({F,rot:!rot})
 if(a==='+'||a==='−'){camera.zoom=T.MathUtils.clamp(camera.zoom*(a==='+'?1.25:.8),.5,5);camera.updateProjectionMatrix();draw()}
 },opt)
 el.addEventListener('input',e=>setParams({F:e.target.value,rot}),opt)
 ro=new ResizeObserver(size);ro.observe(stage);reset();el.dataset.status='ready'
 }catch(e){console.warn(e);fallback()}
 return {setParams,setStep,setMode,reset,pause,dispose}
}
