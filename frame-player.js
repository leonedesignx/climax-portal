/* Frame challenge: answers are revealed only on request. */
(() => {
'use strict';
const entryId='47985d20-b43a-4c04-b694-5f387f599868';
const folder='https://drive.google.com/drive/folders/1bjYxxGESSjP4Hi4QPh1E9DpDohZfy2wM';
const frames=[
['1_qrdlWAfonmxWSl7Ao0guuUTtbe548FD','Doutor Estranho no Multiverso da Loucura'],
['14h_Y0wpn-pljomSCC-3c7X7m4tMd8Q21','Homem-Aranha: Um Novo Dia'],
['16eHXXGweEnbKgMTYk2gs5GIXxVDEaMEJ','Quarteto Fantástico: Primeiros Passos'],
['1nXPIgZxomeWVClG_V8MOhAZB2KAYGX8I','Vingadores: Ultimato'],
['1u-shUfkbFKFAixNQvqCASzFFQwxR_oKq','Pantera Negra: Wakanda Para Sempre'],
['1uMCfJZYyCpWD4RiV-knoKfzs7zslCcOo','Capitão América: Guerra Civil']
];
let dialog,index=0,revealed=false,focus;
function draw(){
 const [id,title]=frames[index];
 dialog.innerHTML='<div class="av-frame-bar"><strong id="frameTitle">Frame '+(index+1)+' de '+frames.length+'</strong><button type="button" id="frameClose" aria-label="Fechar desafio">Fechar ×</button></div><div class="av-frame-stage"><img src="https://drive.google.com/thumbnail?id='+id+'&amp;sz=w1600" alt="Frame '+(index+1)+' do desafio Marvel" referrerpolicy="no-referrer"><p class="av-frame-error" hidden>Não foi possível carregar este frame. Abra os arquivos no Drive.</p></div><div class="av-frame-bottom"><p id="frameAnswer" class="av-frame-answer" aria-live="polite">'+(revealed?title:'Qual é o filme?')+'</p><button type="button" id="frameReveal" class="av-primary">'+(revealed?'Ocultar resposta':'Revelar filme')+'</button><div class="av-frame-navigation"><button type="button" id="framePrev" '+(!index?'disabled':'')+'>Anterior</button><span>'+(index+1)+' / 6</span><button type="button" id="frameNext" '+(index===5?'disabled':'')+'>Próximo</button></div><a href="'+folder+'" target="_blank" rel="noopener noreferrer">Abrir pasta no Drive ↗</a><small>Sem sinal? Baixe os frames ou marque “Disponível off-line” no Drive antes de sair. Os nomes dos arquivos no Drive mostram o gabarito.</small></div>';
 dialog.querySelector('#frameClose').onclick=()=>dialog.close();
 dialog.querySelector('#frameReveal').onclick=()=>{revealed=!revealed;dialog.querySelector('#frameAnswer').textContent=revealed?title:'Qual é o filme?';dialog.querySelector('#frameReveal').textContent=revealed?'Ocultar resposta':'Revelar filme'};
 const move=delta=>{index+=delta;revealed=false;draw()};
 dialog.querySelector('#framePrev').onclick=()=>move(-1);
 dialog.querySelector('#frameNext').onclick=()=>move(1);
 dialog.querySelector('img').onerror=()=>{dialog.querySelector('.av-frame-error').hidden=false};
}
function open(){if(!dialog){dialog=document.createElement('dialog');dialog.className='av-frame-player';dialog.setAttribute('aria-labelledby','frameTitle');dialog.addEventListener('close',()=>focus?.focus?.());document.body.append(dialog)}focus=document.activeElement;index=0;revealed=false;draw();dialog.showModal();dialog.querySelector('#frameClose').focus()}
window.CLIMAX_FRAME_PLAYER={entryId,open};
})();
