(function(root){'use strict';
function calculate(p){const {shape,b,t,D,r,E,L,F}=p; if(!['rect','solid','hollow'].includes(shape)||![b,t,D,E,L].every(x=>Number.isFinite(x)&&x>0)||!Number.isFinite(F)||F<0||!Number.isFinite(r)||r<0||r>=1)throw RangeError('Ngoài miền tính');const d=shape==='hollow'?D*r:0,I=shape==='rect'?b*t**3/12:Math.PI*(D**4-d**4)/64,A=shape==='rect'?b*t:Math.PI*(D**2-d**2)/4,EI=E*1000*I,k=48*EI/L**3,delta=F/k,stress=F*L*(shape==='rect'?t:D)/(8*I);return {I,A,EI,k,delta,stress,warning:L/(shape==='rect'?Math.max(b,t):D)<10||delta/L>.02}}
function strips(b,t,N){if(!(b>0&&t>0&&Number.isInteger(N)&&N>=2))throw RangeError('Dải');const dy=t/N,rows=Array.from({length:N},(_,i)=>{const y=-t/2+(i+.5)*dy;return {y,dy,area:b*dy,I:b*dy*y*y}});const exact=b*t**3/12,total=rows.reduce((a,r)=>a+r.I,0);return {rows,exact,total,error:100*(total/exact-1)}}
function deflection(x,L,delta){const u=Math.max(0,Math.min(.5,.5-Math.abs(x)/L));return delta*u*(3-4*u*u)}
const api={calculate,strips,deflection};if(typeof module!=='undefined')module.exports=api;else root.GSScience=api;
})(globalThis);
