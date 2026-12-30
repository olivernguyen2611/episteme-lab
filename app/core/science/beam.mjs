export function beam({b=12,t=4,E=110,L=180,F=30,D=null,d=0}={}){
 if(![E,L,F,...(D===null?[b,t]:[D])].every(n=>Number.isFinite(n)&&n>0)||!Number.isFinite(d)||d<0||(D===null?d!==0:d>=D))throw RangeError('Thông số ngoài miền tính')
 const I=D===null?b*t**3/12:Math.PI*(D**4-d**4)/64,A=D===null?b*t:Math.PI*(D**2-d**2)/4,EI=1000*E*I,k=48*EI/L**3,delta=F/k,stress=F*L*(D??t)/(8*I)
 return {I,A,EI,k,delta,stress,warning:L/(D??Math.max(b,t))<10||delta/L>.02,units:['mm⁴','mm²','N·mm²','N/mm','mm','MPa'],assumptions:'Euler–Bernoulli · hai gối đơn giản · tải giữa nhịp · đàn hồi tuyến tính · võng nhỏ'}
}
