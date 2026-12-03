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
function prepare(entry){if(entry.id!==entryId)return entry;return {...entry,drive_url:folder,idea:'ANTES DE GRAVAR\nOs seis frames já estão prontos. Toque em Ver frames ou em Abrir desafio dos frames. Mostre a imagem e revele o filme depois do palpite. Comece novamente pelo frame 1 com cada pessoa.\nPara usar sem sinal, baixe os arquivos ou marque Disponível off-line no Drive antes de sair. Os nomes dos arquivos do Drive mostram o gabarito; abra a imagem antes de mostrar ao participante.\n\nVOCÊ FALA\n“Adivinhe o filme pelo frame, versão Marvel. Bora?”\n\nMOSTRE E PERGUNTE\n1. “Que filme é esse?”\n2. “E esse aqui?”\n3. “Esse você sabe?”\n4. “Bora pro próximo?”\n5. “E esse?”\n6. “Esse é o último!”\nEspere o palpite antes de revelar. Grave duas ou três pessoas separadamente, com os mesmos frames na mesma ordem.\n\nGABARITO PARA VOCÊ\n'+frames.map((f,i)=>(i+1)+'. '+f[1]).join('\n')+'\n\nREAJA\nSe acertar: “Boa!”\nSe errar: “Quase! É [nome do filme].”\n\nFECHE\n“Quantos você acertou?”\n\nPARA QUEM FILMA\nPreserve as respostas rápidas e as reações de cada pessoa.\n\nNA EDIÇÃO\nNa edição, a Clímax reúne os palpites e mostra os frames com as respostas.'}}
window.CLIMAX_FRAME_PLAYER={entryId,open,prepare};
})();
