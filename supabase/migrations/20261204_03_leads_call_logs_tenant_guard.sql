CREATE OR REPLACE FUNCTION public.current_tenant_id()
RETURNS uuid
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT tenant_id FROM public.users WHERE id = auth.uid();
$$;

CREATE OR REPLACE FUNCTION public.enforce_lead_tenant()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF auth.uid() IS NOT NULL THEN
    IF TG_OP = 'INSERT' THEN
      NEW.tenant_id := public.current_tenant_id();
      NEW.user_id := auth.uid();
    ELSIF TG_OP = 'UPDATE' THEN
      NEW.tenant_id := OLD.tenant_id;
      NEW.user_id := OLD.user_id;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.enforce_call_log_tenant()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF auth.uid() IS NOT NULL THEN
    IF TG_OP = 'INSERT' THEN
      NEW.tenant_id := public.current_tenant_id();
      NEW.user_id := auth.uid();
    ELSIF TG_OP = 'UPDATE' THEN
      NEW.tenant_id := OLD.tenant_id;
      NEW.user_id := OLD.user_id;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER leads_tenant_guard
BEFORE INSERT OR UPDATE ON public.leads
FOR EACH ROW EXECUTE FUNCTION public.enforce_lead_tenant();

CREATE OR REPLACE TRIGGER call_logs_tenant_guard
BEFORE INSERT OR UPDATE ON public.call_logs
FOR EACH ROW EXECUTE FUNCTION public.enforce_call_log_tenant();

DO $$
DECLARE
  p record;
  using_clause text;
  check_clause text;
BEGIN
  FOR p IN
    SELECT tablename, policyname, cmd
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename IN ('leads','call_logs')
      AND cmd IN ('INSERT','UPDATE','ALL')
  LOOP
    IF p.tablename = 'leads' THEN
      using_clause := 'tenant_id = public.current_tenant_id()';
      check_clause := 'tenant_id = public.current_tenant_id()';
    ELSE
      using_clause := 'tenant_id = public.current_tenant_id() AND user_id = auth.uid()';
      check_clause := 'tenant_id = public.current_tenant_id() AND user_id = auth.uid()';
    END IF;
    IF p.cmd = 'INSERT' THEN
      EXECUTE format('ALTER POLICY %I ON public.%I WITH CHECK (%s)', p.policyname, p.tablename, check_clause);
    ELSE
      EXECUTE format('ALTER POLICY %I ON public.%I USING (%s) WITH CHECK (%s)', p.policyname, p.tablename, using_clause, check_clause);
    END IF;
  END LOOP;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='leads' AND policyname='leads_insert_own_tenant') THEN
    CREATE POLICY leads_insert_own_tenant ON public.leads FOR INSERT TO authenticated WITH CHECK (tenant_id = public.current_tenant_id());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='leads' AND policyname='leads_update_own_tenant') THEN
    CREATE POLICY leads_update_own_tenant ON public.leads FOR UPDATE TO authenticated USING (tenant_id = public.current_tenant_id()) WITH CHECK (tenant_id = public.current_tenant_id());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='call_logs' AND policyname='call_logs_insert_own_tenant') THEN
    CREATE POLICY call_logs_insert_own_tenant ON public.call_logs FOR INSERT TO authenticated WITH CHECK (tenant_id = public.current_tenant_id() AND user_id = auth.uid());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='call_logs' AND policyname='call_logs_update_own_tenant') THEN
    CREATE POLICY call_logs_update_own_tenant ON public.call_logs FOR UPDATE TO authenticated USING (tenant_id = public.current_tenant_id() AND user_id = auth.uid()) WITH CHECK (tenant_id = public.current_tenant_id() AND user_id = auth.uid());
  END IF;
END $$;

NOTIFY pgrst, 'reload schema';
