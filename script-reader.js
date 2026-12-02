/* Full-viewport, mobile-first reading surface. No review writes happen here. */
(() => {
'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let overlay,current,list=[],size=18,compact=false,previousFocus,previousOverflow;
const speech=title=>/FALA|PERGUNTE|RODADA|COMECE|CONDUZA|FECHE|REAJA|REAÇÃO|LARGADA|ENTREGUE|ABORDE|ORIENTE|DESAFIO|MOSTRE|PENDENTE/.test(title);
function sections(text){return String(text||'').split(/\n\n(?=[A-ZÀ-Ý0-9][A-ZÀ-Ý0-9 :/.()\-]*\n)/).map(chunk=>{const line=chunk.indexOf('\n');return line<0?{title:'ROTEIRO',body:chunk}:{title:chunk.slice(0,line),body:chunk.slice(line+1)}})}

function editingContext(title){
 const t=String(title||'').toLocaleLowerCase('pt-BR');
 if(t.includes('emoji'))return 'Na edição, a Clímax junta os emojis, os palpites e as respostas para quem assistir brincar junto.';
 if(t.includes('frame'))return 'Na edição, a Clímax reúne os palpites e mostra os frames com as respostas.';
 if(t.includes('esse ou aquele'))return 'Na edição, a Clímax mostra as opções e acompanha as escolhas até chegar ao favorito de cada pessoa.';
 if(t.includes('indicar um anime'))return 'Na edição, a Clímax reúne as indicações e os motivos em um vídeo rápido de recomendações.';
 if(t.includes('tripulação'))return 'Na edição, a Clímax apresenta a tripulação de cada pessoa junto das melhores reações.';
 if(t.includes('convença'))return 'Na edição, a Clímax junta os argumentos e as reações à entrega dos brindes para dar ritmo à brincadeira.';
 if(t.includes('cosplay'))return 'Na edição, a Clímax transforma esses takes em uma seleção dos cosplays que você encontrou na CCXP.';
 if(t.includes('pov:'))return 'Na edição, a Clímax junta os encontros, os brindes e as reações para mostrar como foi encontrar você na CCXP.';
 return 'Na edição, a Clímax organiza os melhores momentos para transformar a gravação no vídeo final.';
}

function close(){if(!overlay?.open)return;overlay.close()}
function draw(){const index=list.findIndex(x=>x.id===current.id),blocks=sections(current.idea).map(s=>s.title==='NA EDIÇÃO'?{title:'A CLÍMAX CUIDA DA EDIÇÃO',body:editingContext(current.title)}:s).filter(s=>!compact||speech(s.title));overlay.innerHTML=`<header class="av-reader-bar"><div><span>ROTEIRO DE GRAVAÇÃO</span><strong>${index+1} de ${list.length}</strong></div><button type="button" class="av-reader-close" aria-label="Fechar roteiro">Fechar <span aria-hidden="true">×</span></button></header><div class="av-reader-options"><button type="button" id="readerMode" aria-pressed="${compact}">${compact?'Ver completo':'Só falas'}</button><div class="av-reader-zoom"><button type="button" id="readerSmaller" aria-label="Diminuir texto" ${size<=16?'disabled':''}>A−</button><button type="button" id="readerLarger" aria-label="Aumentar texto" ${size>=26?'disabled':''}>A+</button></div></div><div class="av-reader-scroll" tabindex="0"><article class="av-reader-paper" style="--script-size:${size}px"><div class="av-reader-meta">${esc(current.format.replace(/^Roteiro\s*·?\s*/,''))}</div><h1 id="readerTitle">${esc(current.title)}</h1><p class="av-reader-summary">${esc(current.objective||'')}</p><div class="av-reader-key">Leia as falas em voz alta. As orientações são para você e para quem filma.</div>${blocks.map((s,i)=>`<section class="av-reader-section ${/VOCÊ FALA/.test(s.title)?'is-speech':''} ${s.title==='PENDENTE'?'is-pending':''}"><h2><span class="av-reader-section-marker" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>${esc(s.title)}</h2><p>${esc(s.body)}</p></section>`).join('')}<p class="av-reader-end">FIM DO ROTEIRO · CLÍMAX STUDIO</p></article></div><footer class="av-reader-footer"><button type="button" id="readerPrevious" ${index===0?'disabled':''}>Anterior</button><span>${index+1} / ${list.length}</span><button type="button" id="readerNext" ${index===list.length-1?'disabled':''}>Próximo</button></footer>`;
overlay.querySelector('.av-reader-close').onclick=close;overlay.querySelector('#readerMode').onclick=()=>{compact=!compact;draw()};overlay.querySelector('#readerSmaller').onclick=()=>{size=Math.max(16,size-1);draw()};overlay.querySelector('#readerLarger').onclick=()=>{size=Math.min(26,size+1);draw()};overlay.querySelector('#readerPrevious').onclick=()=>{if(index>0){current=list[index-1];compact=false;draw();overlay.querySelector('.av-reader-scroll').focus()}};overlay.querySelector('#readerNext').onclick=()=>{if(index<list.length-1){current=list[index+1];compact=false;draw();overlay.querySelector('.av-reader-scroll').focus()}};
}
function open(entry,scripts){if(!entry||!Array.isArray(scripts)||!scripts.some(e=>e.id===entry.id))return;if(!overlay){overlay=document.createElement('dialog');overlay.className='av-script-reader';overlay.setAttribute('aria-labelledby','readerTitle');overlay.addEventListener('close',()=>{document.body.style.overflow=previousOverflow||'';previousFocus?.focus?.();window.dispatchEvent(new Event('climax-reader-close'))});document.body.append(overlay)}previousFocus=document.activeElement;previousOverflow=document.body.style.overflow;current=entry;list=scripts;compact=false;draw();document.body.style.overflow='hidden';overlay.showModal();overlay.querySelector('.av-reader-close').focus();}
window.CLIMAX_SCRIPT_READER={open,isOpen:()=>Boolean(overlay?.open),sections};
})();