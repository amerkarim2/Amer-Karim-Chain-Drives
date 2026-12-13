(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ChainLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function teeth(raw,label){const v=num(raw,label);if(!Number.isInteger(v))throw Error(label+' يجب أن يكون عددًا صحيحًا من الأسنان.');if(v<5)throw Error(label+' يجب أن يكون 5 أسنان على الأقل.');return v;}
function positive(raw,label){const v=num(raw,label);if(v<=0)throw Error(label+' يجب أن يكون أكبر من صفر.');return v;}
function speed(zRaw,pitchRaw,rpmRaw,powerRaw){
  const z=teeth(zRaw,'عدد أسنان العجلة الصغيرة'),p=positive(pitchRaw,'خطوة السلسلة (mm)'),n=positive(rpmRaw,'سرعة الدوران (rpm)'),P=positive(powerRaw,'القدرة المنقولة (kW)');
  const v=z*p*n/60000;
  const d=p/Math.sin(Math.PI/z);
  return {z,pitch:p,rpm:n,power:P,speed:v,pitchDiameter:d,tension:1000*P/v};
}
function ratio(z1Raw,z2Raw,rpmRaw){
  const z1=teeth(z1Raw,'عدد أسنان العجلة الصغيرة'),z2=teeth(z2Raw,'عدد أسنان العجلة الكبيرة'),n1=positive(rpmRaw,'سرعة العجلة الصغيرة (rpm)');
  return {z1,z2,ratio:z1/z2,reduction:z2/z1,driven:Math.abs(n1*z1/z2),driver:n1};
}
function length(z1Raw,z2Raw,centreRaw,pitchRaw){
  const z1=teeth(z1Raw,'عدد أسنان العجلة الصغيرة'),z2=teeth(z2Raw,'عدد أسنان العجلة الكبيرة'),C=positive(centreRaw,'المسافة بين المركزين (mm)'),p=positive(pitchRaw,'خطوة السلسلة (mm)');
  const outside=p*(0.6+1/Math.tan(Math.PI/z1))+p*(0.6+1/Math.tan(Math.PI/z2));
  if(C<=outside/2)throw Error('المسافة بين المركزين قصيرة جدًا، فالعجلتان تتلامسان. ارفع المسافة حتى تتجاوز نصف مجموع قطريهما الخارجيين.');
  const exact=2*C/p+(z1+z2)/2+Math.pow(z2-z1,2)*p/(4*Math.PI*Math.PI*C);
  const even=Math.ceil(exact/2)*2;
  const X=2*even-z1-z2;
  const inner=X*X-8*Math.pow(z2-z1,2)/(Math.PI*Math.PI);
  return {exact,even,centre:C,newCentre:p/8*(X+Math.sqrt(inner)),pitch:p,z1,z2,minCentre:outside/2};
}
return {speed,ratio,length,fmt};
}));