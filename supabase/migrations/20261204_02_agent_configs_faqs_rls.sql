CREATE OR REPLACE FUNCTION public.current_tenant_id()
RETURNS uuid
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT tenant_id FROM public.users WHERE id = auth.uid();
$$;

ALTER TABLE public.agent_configs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.agent_configs FROM anon;
REVOKE ALL ON public.faqs FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.agent_configs TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.faqs TO authenticated;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='agent_configs' AND policyname='agent_configs_select_own') THEN
    ALTER POLICY agent_configs_select_own ON public.agent_configs USING (client_id = public.current_tenant_id());
  ELSE
    CREATE POLICY agent_configs_select_own ON public.agent_configs FOR SELECT TO authenticated USING (client_id = public.current_tenant_id());
  END IF;
  IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='agent_configs' AND policyname='agent_configs_insert_own') THEN
    ALTER POLICY agent_configs_insert_own ON public.agent_configs WITH CHECK (client_id = public.current_tenant_id());
  ELSE
    CREATE POLICY agent_configs_insert_own ON public.agent_configs FOR INSERT TO authenticated WITH CHECK (client_id = public.current_tenant_id());
  END IF;
  IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='agent_configs' AND policyname='agent_configs_update_own') THEN
    ALTER POLICY agent_configs_update_own ON public.agent_configs USING (client_id = public.current_tenant_id()) WITH CHECK (client_id = public.current_tenant_id());
  ELSE
    CREATE POLICY agent_configs_update_own ON public.agent_configs FOR UPDATE TO authenticated USING (client_id = public.current_tenant_id()) WITH CHECK (client_id = public.current_tenant_id());
  END IF;
  IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='agent_configs' AND policyname='agent_configs_delete_own') THEN
    ALTER POLICY agent_configs_delete_own ON public.agent_configs USING (client_id = public.current_tenant_id());
  ELSE
    CREATE POLICY agent_configs_delete_own ON public.agent_configs FOR DELETE TO authenticated USING (client_id = public.current_tenant_id());
  END IF;
END $$;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='faqs' AND policyname='faqs_select_own') THEN
    ALTER POLICY faqs_select_own ON public.faqs USING (client_id = public.current_tenant_id());
  ELSE
    CREATE POLICY faqs_select_own ON public.faqs FOR SELECT TO authenticated USING (client_id = public.current_tenant_id());
  END IF;
  IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='faqs' AND policyname='faqs_insert_own') THEN
    ALTER POLICY faqs_insert_own ON public.faqs WITH CHECK (client_id = public.current_tenant_id());
  ELSE
    CREATE POLICY faqs_insert_own ON public.faqs FOR INSERT TO authenticated WITH CHECK (client_id = public.current_tenant_id());
  END IF;
  IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='faqs' AND policyname='faqs_update_own') THEN
    ALTER POLICY faqs_update_own ON public.faqs USING (client_id = public.current_tenant_id()) WITH CHECK (client_id = public.current_tenant_id());
  ELSE
    CREATE POLICY faqs_update_own ON public.faqs FOR UPDATE TO authenticated USING (client_id = public.current_tenant_id()) WITH CHECK (client_id = public.current_tenant_id());
  END IF;
  IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='faqs' AND policyname='faqs_delete_own') THEN
    ALTER POLICY faqs_delete_own ON public.faqs USING (client_id = public.current_tenant_id());
  ELSE
    CREATE POLICY faqs_delete_own ON public.faqs FOR DELETE TO authenticated USING (client_id = public.current_tenant_id());
  END IF;
END $$;

NOTIFY pgrst, 'reload schema';
