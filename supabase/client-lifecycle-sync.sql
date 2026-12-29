begin;
create or replace function public.climax_panel_manage_client(p_token text,p_client uuid default null,p_action text default 'list',p_patch jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path='' as $fn$
declare expected text; c public.clients%rowtype; k text;
begin
 select sync_token into expected from private.climax_panel_sync_config where id=1;
 if expected is null or p_token is distinct from expected then raise exception 'unauthorized' using errcode='42501';end if;
 if p_action='list' then
 return coalesce((select jsonb_agg(jsonb_build_object('id',x.id,'name',x.name,'contact_name',x.contact_name,'contact_email',x.contact_email,'whatsapp_phone',x.whatsapp_phone,'display_subtitle',x.display_subtitle,'drive_folder_url',x.drive_folder_url,'active',x.active,'monthly_fee',f.monthly_fee,'updated_at',x.updated_at) order by x.name) from public.clients x left join public.client_financials f on f.client_id=x.id),'[]'::jsonb);
 end if;
 if p_action not in ('update','archive','restore') then raise exception 'Ação inválida';end if;
 select * into c from public.clients where id=p_client for update;
 if not found then raise exception 'Cliente não encontrado';end if;
 if p_action='update' then
 if jsonb_typeof(p_patch)<>'object' then raise exception 'Dados inválidos';end if;
 for k in select jsonb_object_keys(p_patch) loop
 if k not in ('name','contact_name','contact_email','whatsapp_phone','display_subtitle','drive_folder_url','monthly_fee') then raise exception 'Campo não permitido: %',k;end if;
 end loop;
 if p_patch?'name' and (coalesce(length(trim(p_patch->>'name')),0) not between 1 and 120) then raise exception 'Informe um nome de até 120 caracteres';end if;
 if p_patch?'drive_folder_url' and coalesce(p_patch->>'drive_folder_url','')<>'' and p_patch->>'drive_folder_url' !~ '^https://' then raise exception 'Use um link https';end if;
 if p_patch?'monthly_fee' and (p_patch->>'monthly_fee')::numeric<0 then raise exception 'Valor inválido';end if;
 update public.clients set name=case when p_patch?'name' then trim(p_patch->>'name') else name end,
 initials=case when p_patch?'name' then upper(left(trim(p_patch->>'name'),2)) else initials end,
 contact_name=case when p_patch?'contact_name' then nullif(p_patch->>'contact_name','') else contact_name end,
 contact_email=case when p_patch?'contact_email' then nullif(p_patch->>'contact_email','') else contact_email end,
 whatsapp_phone=case when p_patch?'whatsapp_phone' then nullif(p_patch->>'whatsapp_phone','') else whatsapp_phone end,
 display_subtitle=case when p_patch?'display_subtitle' then nullif(p_patch->>'display_subtitle','') else display_subtitle end,
 drive_folder_url=case when p_patch?'drive_folder_url' then nullif(p_patch->>'drive_folder_url','') else drive_folder_url end,
 updated_at=now() where id=c.id;
 if p_patch?'monthly_fee' then
 insert into public.client_financials(client_id,monthly_fee) values(c.id,(p_patch->>'monthly_fee')::numeric)
 on conflict(client_id) do update set monthly_fee=excluded.monthly_fee,updated_at=now();
 end if;
 else
 update public.clients set active=(p_action='restore'),updated_at=now() where id=c.id;
 end if;
 return jsonb_build_object('ok',true,'client_id',c.id);
end $fn$;
revoke all on function public.climax_panel_manage_client(text,uuid,text,jsonb) from public;
grant execute on function public.climax_panel_manage_client(text,uuid,text,jsonb) to anon,authenticated;
commit;
