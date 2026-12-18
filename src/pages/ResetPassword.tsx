import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";

export default function ResetPassword() {
  const [allowed, setAllowed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    let active = true;
    const recovery = new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery";
    const validate = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (active) { setAllowed(!error && !!data.user); setChecking(false); }
    };
    const { data: { subscription } } = supabase.auth.onAuthStateChange(event => {
      if (event === "PASSWORD_RECOVERY") queueMicrotask(() => { if (active) void validate(); });
    });
    if (recovery) void validate().catch(() => { if (active) setChecking(false); });
    else setChecking(false);
    return () => { active = false; subscription.unsubscribe(); };
  }, []);
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!allowed) return;
    if (password.length < 6) { setMessage("Senha deve ter pelo menos 6 caracteres"); return; }
    if (password !== confirm) { setMessage("As senhas não coincidem"); return; }
    setBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) { setMessage("Não foi possível alterar a senha. Solicite um novo link e tente novamente."); return; }
      setDone(true);
      setAllowed(false);
      await supabase.auth.signOut();
    } catch { setMessage("Não foi possível concluir. Tente novamente."); }
    finally { setBusy(false); }
  };
  return <main className="min-h-screen bg-background flex items-center justify-center p-4">
    <div className="bg-card rounded-3xl p-6 sm:p-8 w-full max-w-md space-y-5 card-elevated">
      <h1 className="text-2xl font-bold text-center">Redefinir senha</h1>
      {checking ? <p role="status">Verificando link...</p> : done ? <p role="status">Senha alterada com sucesso. Entre com sua nova senha.</p> : !allowed ? <p role="status">Link inválido ou expirado. Solicite um novo link em “Esqueci minha senha”.</p> : <form onSubmit={submit} className="space-y-4">
        <Input aria-label="Nova senha" type="password" placeholder="Nova senha" autoComplete="new-password" required value={password} onChange={e => setPassword(e.target.value)} disabled={busy} />
        <Input aria-label="Confirmar nova senha" type="password" placeholder="Confirmar nova senha" autoComplete="new-password" required value={confirm} onChange={e => setConfirm(e.target.value)} disabled={busy} />
        {message && <p role="alert" className="text-sm text-destructive">{message}</p>}
        <Button className="w-full" disabled={busy}>{busy ? "Salvando..." : "Salvar nova senha"}</Button>
      </form>}
      <Link to="/auth" className="block text-center text-primary">Voltar para entrar</Link>
    </div>
  </main>;
}
