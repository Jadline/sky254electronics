-- Customers pay at an M-Pesa agent (Withdraw Cash, From Agent): the agent number and store number
-- work together, so both are needed. Replaces the paybill on the site; the old mpesa_paybill and
-- mpesa_paybill_account columns are left in place, unused.
-- Safe to run more than once. Run it BEFORE deploying the code that reads these columns.
alter table public.shop_settings add column if not exists mpesa_agent text
  check (mpesa_agent is null or mpesa_agent ~ '^[0-9]{4,8}$');
alter table public.shop_settings add column if not exists mpesa_agent_store text
  check (mpesa_agent_store is null or mpesa_agent_store ~ '^[0-9]{4,8}$');
