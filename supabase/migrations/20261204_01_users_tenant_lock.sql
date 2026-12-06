CREATE OR REPLACE FUNCTION public.current_tenant_id()
RETURNS uuid
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT tenant_id FROM public.users WHERE id = auth.uid();
$$;

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

REVOKE UPDATE ON public.users FROM authenticated;
REVOKE UPDATE ON public.users FROM anon;
GRANT SELECT ON public.users TO authenticated;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'users' AND policyname = 'users_select_own'
  ) THEN
    ALTER POLICY users_select_own ON public.users USING (id = auth.uid());
  ELSE
    CREATE POLICY users_select_own ON public.users
      FOR SELECT TO authenticated USING (id = auth.uid());
  END IF;
END $$;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'users' AND policyname = 'users_update_own_tenant'
  ) THEN
    ALTER POLICY users_update_own_tenant ON public.users
      USING (id = auth.uid())
      WITH CHECK (id = auth.uid() AND tenant_id = public.current_tenant_id());
  ELSE
    CREATE POLICY users_update_own_tenant ON public.users
      FOR UPDATE TO authenticated
      USING (id = auth.uid())
      WITH CHECK (id = auth.uid() AND tenant_id = public.current_tenant_id());
  END IF;
END $$;

CREATE OR REPLACE FUNCTION public.prevent_tenant_id_change()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF auth.uid() IS NOT NULL AND NEW.tenant_id IS DISTINCT FROM OLD.tenant_id THEN
    RAISE EXCEPTION 'tenant_id is immutable for authenticated users';
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER users_tenant_id_immutable
BEFORE UPDATE ON public.users
FOR EACH ROW EXECUTE FUNCTION public.prevent_tenant_id_change();

NOTIFY pgrst, 'reload schema';
