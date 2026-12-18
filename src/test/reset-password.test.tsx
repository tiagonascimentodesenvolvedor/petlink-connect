import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ResetPassword from "@/pages/ResetPassword";
const mocks = vi.hoisted(() => ({ getUser: vi.fn(), updateUser: vi.fn(), signOut: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: { ...mocks, onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }) } } }));
beforeEach(() => { vi.clearAllMocks(); window.location.hash = ""; });
afterEach(cleanup);
it("rejects a reset page without a recovery link", async () => {
  render(<MemoryRouter><ResetPassword /></MemoryRouter>);
  expect(await screen.findByRole("status")).toHaveTextContent("Link inválido ou expirado");
  expect(mocks.updateUser).not.toHaveBeenCalled();
});
it("updates the password with a verified recovery session and no current password", async () => {
  window.location.hash = "type=recovery";
  mocks.getUser.mockResolvedValue({ data: { user: { id: "tutor" } }, error: null });
  mocks.updateUser.mockResolvedValue({ error: null }); mocks.signOut.mockResolvedValue({ error: null });
  render(<MemoryRouter><ResetPassword /></MemoryRouter>);
  fireEvent.change(await screen.findByLabelText("Nova senha", { exact: true }), { target: { value: "novasenha" } });
  fireEvent.change(screen.getByLabelText("Confirmar nova senha"), { target: { value: "outrasenha" } });
  fireEvent.click(screen.getByRole("button", { name: "Salvar nova senha" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("As senhas não coincidem");
  expect(mocks.updateUser).not.toHaveBeenCalled();
  fireEvent.change(screen.getByLabelText("Confirmar nova senha"), { target: { value: "novasenha" } });
  fireEvent.click(screen.getByRole("button", { name: "Salvar nova senha" }));
  await waitFor(() => expect(mocks.updateUser).toHaveBeenCalledWith({ password: "novasenha" }));
  expect(await screen.findByRole("status")).toHaveTextContent("Senha alterada com sucesso");
});
