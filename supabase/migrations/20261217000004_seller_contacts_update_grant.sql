-- UniBuy migration: let sellers upsert their own WhatsApp contact row
-- Already applied manually in the Supabase SQL Editor.
-- The row-level security policy still guarantees seller_id can only equal the signed-in user's id.

grant update (seller_id, whatsapp_number) on public.seller_contacts to authenticated;
