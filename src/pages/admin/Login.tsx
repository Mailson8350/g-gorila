import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CircleAlert,
  Eye,
  EyeOff,
  LockKeyhole,
  LoaderCircle,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import SeoHead from "../../components/SeoHead";
import gorilaLogo from "../../../imagens/logo gorila.jpeg";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => null);

      if (!res.ok) {
        setError(data?.error || "Não foi possível iniciar sessão. Verifique os seus dados.");
        return;
      }
      if (!data?.token || !data?.user) {
        setError("Resposta inválida do servidor. Tente novamente.");
        return;
      }

      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("adminUser", JSON.stringify(data.user));
      navigate("/admin/dashboard");
    } catch {
      setError("Erro de conexão com o servidor. Verifique a sua ligação e tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#101211] p-4 sm:p-8">
      <SeoHead title="Admin Login" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -right-32 h-[32rem] w-[32rem] rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative grid w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-[0_32px_100px_rgba(0,0,0,0.45)] md:min-h-[680px] md:grid-cols-2">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-[#191c1a] p-10 text-white md:flex lg:p-14">
          <div aria-hidden="true" className="absolute -right-24 top-24 h-72 w-72 rounded-full border border-white/5" />
          <div aria-hidden="true" className="absolute -right-12 top-36 h-48 w-48 rounded-full border border-white/5" />
          <div aria-hidden="true" className="absolute -bottom-36 -left-28 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white p-3 shadow-xl">
              <img src={gorilaLogo} alt="Gorila Group" className="h-14 w-auto max-w-[220px] object-contain" />
            </div>
            <p className="mt-10 text-xs font-black uppercase tracking-[0.3em] text-primary">
              Plataforma de gestão
            </p>
            <h1 className="mt-5 max-w-md text-5xl font-black leading-[1.04] tracking-tight text-white lg:text-6xl">
              Tudo sob
              <br />
              controlo.
              <span className="mt-2 block text-primary">Num só lugar.</span>
            </h1>
            <p className="mt-6 max-w-sm text-base leading-7 text-zinc-400">
              Aceda ao painel da Gorila para gerir conteúdos, serviços e projetos com simplicidade.
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-primary">
                <ShieldCheck size={20} />
              </span>
              <div>
                <p className="text-sm font-bold text-white">Área protegida</p>
                <p className="mt-0.5 text-xs text-zinc-500">Acesso exclusivo à equipa</p>
              </div>
            </div>
            <span className="hidden text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600 lg:block">
              Gorila Group
            </span>
          </div>
        </section>

        <section className="flex flex-col justify-center px-6 py-10 sm:px-12 md:px-10 lg:px-16">
          <div className="mb-9 flex items-center justify-between md:hidden">
            <img src={gorilaLogo} alt="Gorila Group" className="h-10 w-auto max-w-[170px] object-contain" />
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700">
              <ShieldCheck size={20} />
            </span>
          </div>

          <div className="mb-8">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-emerald-700">
              Painel de gestão
            </p>
            <h2 className="text-3xl font-black tracking-tight text-zinc-950 sm:text-4xl">
              Bem-vindo de volta
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-500">
              Introduza os seus dados para aceder à área administrativa.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="admin-username" className="text-sm font-bold text-zinc-700">
                Utilizador
              </label>
              <div className="group relative">
                <UserRound
                  aria-hidden="true"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors group-focus-within:text-emerald-700"
                  size={19}
                />
                <input
                  id="admin-username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  autoCapitalize="none"
                  required
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError("");
                  }}
                  className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-4 pl-12 pr-4 text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-emerald-700 focus:bg-white focus:ring-4 focus:ring-emerald-700/10"
                  placeholder="O seu utilizador"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="admin-password" className="text-sm font-bold text-zinc-700">
                Palavra-passe
              </label>
              <div className="group relative">
                <LockKeyhole
                  aria-hidden="true"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors group-focus-within:text-emerald-700"
                  size={19}
                />
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-4 pl-12 pr-12 text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-emerald-700 focus:bg-white focus:ring-4 focus:ring-emerald-700/10"
                  placeholder="Introduza a sua palavra-passe"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
              >
                <CircleAlert className="mt-0.5 shrink-0" size={18} />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-[#191c1a] px-6 py-4 font-bold text-white shadow-lg shadow-zinc-900/10 transition hover:bg-emerald-800 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-emerald-700/20 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle className="animate-spin" size={19} />
                  <span>A autenticar...</span>
                </>
              ) : (
                <>
                  <span>Entrar no painel</span>
                  <ArrowRight className="transition-transform group-hover:translate-x-1" size={19} />
                </>
              )}
            </button>
          </form>

          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-zinc-400">
            <LockKeyhole size={14} />
            <span>As suas credenciais são transmitidas de forma segura.</span>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-6">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 transition hover:text-zinc-900">
              <ArrowLeft size={16} />
              Voltar ao site
            </Link>
            <span className="text-xs text-zinc-400">
              &copy; {new Date().getFullYear()} Gorila Group
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
