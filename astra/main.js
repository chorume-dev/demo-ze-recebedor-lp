const $=s=>document.querySelector(s)
const screens=[...document.querySelectorAll('.gallery img')]
const steps=[...document.querySelectorAll('article')]
const mobile=matchMedia('(max-width:850px)')
const motion=!matchMedia('(prefers-reduced-motion:reduce)').matches
gsap.registerPlugin(ScrollTrigger)
if(motion){
 gsap.to('.art img',{rotationY:-19,yPercent:10,scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})
 screens.forEach((el,i)=>gsap.from(el,{rotationY:(i-1)*34,y:i===1?0:60,scrollTrigger:{trigger:'.gallery',start:'top bottom',end:'center center',scrub:true}}))
}
let active=-1,render
function update(){
 let index=0
 steps.forEach((step,i)=>{
 if(step.getBoundingClientRect().top<innerHeight*(mobile.matches?.78:.5)) index=i
 })
 if(index!==active){
 active=index
 $('.scene').style.opacity=index?0:1
 $('.device').style.opacity=index?1:0
 if(index) $('.device img').src=screens[index-1].src
 }
 if(render&&index) render(index-1,steps[index].getBoundingClientRect().top/innerHeight)
}
addEventListener('scroll',update,{passive:true})
addEventListener('resize',update)
update()
if(motion&&location.protocol!=='file:') import('./phone.js').then(async module=>{
 render=await module.phone($('.device'),screens)
 update()
}).catch(()=>{})
const message=$('#message')
message.value='Olá! Podemos avaliar o Zé Recebedor para a nossa portaria? O entregador lê um QR Code, assina no celular e confirma a entrega com uma palavra-chave.'+(/https?:/.test(location.protocol)&&!['localhost','127.0.0.1'].includes(location.hostname)?' '+location.href.split('#')[0]:'')
$('#share').onclick=async()=>{
 if(navigator.share)try{await navigator.share({text:message.value});return}catch(e){if(e.name==='AbortError')return}
 $('#fallback').hidden=false
 message.focus()
 message.select()
}
$('#copy').onclick=async()=>{
 message.select()
 try{await navigator.clipboard.writeText(message.value);$('#copy').textContent='Mensagem copiada'}catch{$('#copy').textContent='Selecione e copie o texto acima'}
}
