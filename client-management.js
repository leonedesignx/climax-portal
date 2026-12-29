/* Administrative client lifecycle. Existing RLS remains authoritative. */
(() => {
function admin(){return actualRole==='admin'&&role==='admin'}
async function refresh(){const keep=route;await hydrateFromBackend(authUser);route=keep;if(!clients.some(c=>c.id===currentClient))currentClient=clients[0]?.id||'';if(adminViewClient!=='all'&&!clients.some(c=>c.id===adminViewClient))adminViewClient='all';closeModal();render()}
function edit(id){if(!admin())return;const c=clients.find(x=>x.id===id);if(!c)return;
 const fields=[['clientEditName','Nome da marca / cliente',c.name],['clientEditContact','Responsável',c.contact],['clientEditSubtitle','Subtítulo do perfil',c.displaySubtitle],['clientEditEmail','E-mail de contato',c.email],['clientEditPhone','WhatsApp',c.whatsapp],['clientEditDrive','Pasta no Drive',c.driveFolderUrl]];
 openModal('Editar cliente', '<div class="form-grid">'+fields.map(([id,label,value])=>'<div class="field full"><label for="'+id+'">'+label+'</label><input id="'+id+'" maxlength="'+(id==='clientEditDrive'?2000:120)+'" value="'+escapeHtml(value||'')+'"></div>').join('')+'</div>','<button class="btn btn-secondary" data-close-modal>Cancelar</button><button class="btn" id="saveClientDetails">Salvar alterações</button>');
 const button=document.getElementById('saveClientDetails');button.onclick=()=>runBusy(button,'Salvando…',async()=>{
 const values=Object.fromEntries(fields.map(([id])=>[id,document.getElementById(id).value.trim()]));
 if(!values.clientEditName)throw new Error('Informe o nome do cliente.');
 if(values.clientEditDrive&&!safeUrl(values.clientEditDrive))throw new Error('Informe um link válido para o Drive.');
 const result=await db.from('clients').update({name:values.clientEditName,initials:makeInitials(values.clientEditName),contact_name:values.clientEditContact||null,contact_email:values.clientEditEmail||null,display_subtitle:values.clientEditSubtitle||null,whatsapp_phone:values.clientEditPhone||null,drive_folder_url:values.clientEditDrive||null,updated_at:new Date().toISOString()}).eq('id',id).select('id').single();if(result.error)throw result.error;
 await refresh();toast('Cliente atualizado. A gestão recebe a alteração automaticamente.');
 }).catch(e=>toast(formatError(e,'Não foi possível salvar o cliente.'),'error'));
}
function archive(id){if(!admin())return;const c=clients.find(x=>x.id===id);if(!c)return;
 openModal('Excluir cliente','<p>Excluir <strong>'+escapeHtml(c.name)+'</strong> das listas ativas do portal e da gestão?</p><p>Os conteúdos e o histórico serão preservados. Você poderá restaurar o cadastro em Excluídos.</p>','<button class="btn btn-secondary" data-close-modal>Cancelar</button><button class="btn btn-danger" id="confirmRemoveClient">Excluir cliente</button>');
 const b=document.getElementById('confirmRemoveClient');b.onclick=()=>runBusy(b,'Excluindo…',async()=>{const r=await db.from('clients').update({active:false,updated_at:new Date().toISOString()}).eq('id',id).select('id').single();if(r.error)throw r.error;await refresh();toast('Cliente removido. O histórico foi preservado.');}).catch(e=>toast(formatError(e),'error'));
}
function removed(){if(!admin())return;const rows=window.CLIMAX_ARCHIVED_CLIENTS||[];
 openModal('Clientes excluídos',rows.map(c=>'<div class="editorial-approved-banner"><strong>'+escapeHtml(c.name)+'</strong><button class="btn btn-secondary" data-restore-client="'+escapeHtml(c.id)+'">Restaurar</button></div>').join('')||'<p>Nenhum cliente excluído.</p>','<button class="btn btn-secondary" data-close-modal>Fechar</button>');
 document.querySelectorAll('[data-restore-client]').forEach(b=>b.onclick=()=>runBusy(b,'Restaurando…',async()=>{const r=await db.from('clients').update({active:true,updated_at:new Date().toISOString()}).eq('id',b.dataset.restoreClient).select('id').single();if(r.error)throw r.error;await refresh();toast('Cliente restaurado nos dois sistemas.');}).catch(e=>toast(formatError(e),'error')));
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-manage-client],[data-remove-client],[data-client-removed]');if(!b||!admin())return;e.preventDefault();e.stopPropagation();if(b.hasAttribute('data-client-removed'))removed();else if(b.dataset.manageClient)edit(b.dataset.manageClient);else archive(b.dataset.removeClient)},true);
})();
