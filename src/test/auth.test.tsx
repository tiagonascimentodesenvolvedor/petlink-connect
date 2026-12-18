import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Auth from "@/pages/Auth";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
const mocks = vi.hoisted(() => ({ signUp: vi.fn(), signIn: vi.fn(), getUser: vi.fn(), getSession: vi.fn(), reset: vi.fn(), signOut: vi.fn(), social: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: { signUp: mocks.signUp, signInWithPassword: mocks.signIn, getUser: mocks.getUser, getSession: mocks.getSession, resetPasswordForEmail: mocks.reset, signOut: mocks.signOut, onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }) } } }));
vi.mock("@/integrations/lovable/index", () => ({ lovable: { auth: { signInWithOAuth: mocks.social } } }));
vi.mock("@/hooks/use-toast", () => ({ toast: vi.fn() }));
beforeEach(() => { vi.clearAllMocks(); mocks.getSession.mockResolvedValue({ data: { session: null } }); });
afterEach(cleanup);
function mount() { return render(<MemoryRouter initialEntries={["/auth"]}><AuthProvider><Routes><Route path="/auth" element={<Auth />} /><Route path="/discover" element={<p>Área protegida</p>} /></Routes></AuthProvider></MemoryRouter>); }
it("keeps signup without a session on email confirmation and preserves owner name", async () => {
  mocks.signUp.mockResolvedValue({ data: { session: null }, error: null });
  mount(); fireEvent.click(screen.getByRole("button", { name: "Não tem uma conta? Cadastre-se" }));
  fireEvent.change(screen.getByLabelText("Seu Nome"), { target: { value: "Tiago Silva" } });
  fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: "tutor@example.com" } });
  fireEvent.change(screen.getByLabelText("Senha", { exact: true }), { target: { value: "abcdef" } });
  fireEvent.change(screen.getByLabelText("Confirmar Senha"), { target: { value: "abcdef" } });
  fireEvent.click(screen.getByRole("button", { name: "Cadastrar" }));
  expect(await screen.findByRole("heading", { name: "Confirme seu e-mail" })).toBeInTheDocument();
  expect(screen.queryByText("Área protegida")).not.toBeInTheDocument();
  expect(mocks.signUp).toHaveBeenCalledWith(expect.objectContaining({ options: { emailRedirectTo: window.location.origin, data: { owner_name: "Tiago Silva" } } }));
});
it("sends recovery to the public reset page without a password", async () => {
  mocks.reset.mockResolvedValue({ error: null }); mount();
  fireEvent.click(screen.getByRole("button", { name: "Esqueci minha senha" }));
  fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: "tutor@example.com" } });
  fireEvent.click(screen.getByRole("button", { name: "Enviar link de recuperação" }));
  await waitFor(() => expect(mocks.reset).toHaveBeenCalledWith("tutor@example.com", { redirectTo: `${window.location.origin}/reset-password` }));
  expect(await screen.findByRole("status")).toHaveTextContent("Se houver uma conta");
});
it("does not trust a cached session when server validation fails", async () => {
  mocks.getSession.mockResolvedValue({ data: { session: { user: { id: "fake" } } } });
  mocks.getUser.mockResolvedValue({ data: { user: null }, error: new Error("invalid token") });
  function State() { const { user, loading } = useAuth(); return <p>{loading ? "Carregando" : user ? "Autenticado" : "Sem acesso"}</p>; }
  render(<AuthProvider><State /></AuthProvider>);
  expect(await screen.findByText("Sem acesso")).toBeInTheDocument();
  expect(mocks.getUser).toHaveBeenCalled();
});
it("calls the managed social helper with a public callback", async () => {
  mocks.social.mockResolvedValue({ redirected: true }); mount();
  fireEvent.click(screen.getByRole("button", { name: "Continuar com Google" }));
  await waitFor(() => expect(mocks.social).toHaveBeenCalledWith("google", { redirect_uri: `${window.location.origin}/auth` }));
});
