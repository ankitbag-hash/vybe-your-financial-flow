CREATE TABLE public.ask_threads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT 'New question',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ask_threads TO authenticated;
GRANT ALL ON public.ask_threads TO service_role;
ALTER TABLE public.ask_threads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own threads select" ON public.ask_threads FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "own threads insert" ON public.ask_threads FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "own threads update" ON public.ask_threads FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "own threads delete" ON public.ask_threads FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE TABLE public.ask_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  thread_id uuid NOT NULL REFERENCES public.ask_threads(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  sdk_id text NOT NULL,
  role text NOT NULL,
  parts jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (thread_id, sdk_id)
);
CREATE INDEX ask_messages_thread_idx ON public.ask_messages(thread_id, created_at);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ask_messages TO authenticated;
GRANT ALL ON public.ask_messages TO service_role;
ALTER TABLE public.ask_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own messages select" ON public.ask_messages FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "own messages insert" ON public.ask_messages FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.ask_threads t WHERE t.id = thread_id AND t.user_id = auth.uid()));
CREATE POLICY "own messages update" ON public.ask_messages FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "own messages delete" ON public.ask_messages FOR DELETE TO authenticated USING (auth.uid() = user_id);