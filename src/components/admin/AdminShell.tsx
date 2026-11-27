import { ReactNode, useEffect, useMemo, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import clsx from "clsx";
import { getBreadcrumbTrail } from "./menuConfig";
import AdminSidebar from "./Sidebar";
import AdminTopbar from "./Topbar";
import { AdminStatsProvider } from "../../contexts/AdminStatsContext";

interface AdminShellProps {
  children: ReactNode;
}

export default function AdminShell({ children }: AdminShellProps) {
  const location = useLocation();
  const token = localStorage.getItem("adminToken");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() =>
    localStorage.getItem("adminSidebarCollapsed") === "true"
  );

  // Regras dos hooks: todos os hooks devem ser chamados antes de qualquer
  // return condicional, senão o React lança erro de hooks e desmonta a página.
  const breadcrumbs = useMemo(() => getBreadcrumbTrail(location.pathname), [location.pathname]);

  useEffect(() => {
    localStorage.setItem("adminSidebarCollapsed", String(sidebarCollapsed));
  }, [sidebarCollapsed]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = sidebarOpen ? "hidden" : previousOverflow;
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [sidebarOpen]);

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="min-h-screen bg-fundo text-secondary transition-colors duration-300">
      <AdminStatsProvider>
        <div className="lg:flex lg:h-screen">
          <aside
            className={clsx(
              "hidden lg:flex flex-col border-r border-borda bg-secondary transition-all duration-300 lg:h-screen",
              sidebarCollapsed ? "w-20" : "w-80"
            )}
          >
            <AdminSidebar
              collapsed={sidebarCollapsed}
              onItemClick={() => setSidebarOpen(false)}
              onToggleCollapse={() => setSidebarCollapsed((value) => !value)}
            />
          </aside>

          <div className="flex-1 min-h-0 flex flex-col">
            <AdminTopbar
              collapsed={sidebarCollapsed}
              onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
              onOpenMobileSidebar={() => setSidebarOpen(true)}
            />

            <main className="flex-1 min-h-0 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
                  Painel Administrativo
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {breadcrumbs.map((crumb, index) => (
                    <span key={`${crumb.title}-${index}`} className="text-sm text-zinc-600 dark:text-zinc-300">
                      {crumb.title}
                      {index < breadcrumbs.length - 1 && (
                        <span className="mx-2 text-zinc-300 dark:text-zinc-600">/</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="rounded-3xl border border-primary-hover bg-primary-light px-4 py-3 text-sm font-medium text-secondary shadow-sm">
                  Modo admin ativo
                </div>
              </div>
            </div>

            <div className="grid gap-6">{children}</div>
          </main>
        </div>
      </div>
      </AdminStatsProvider>

      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-secondary/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-full max-w-[20rem] overflow-y-auto bg-secondary border-r border-borda shadow-2xl p-6">
            <AdminSidebar
              mobile
              collapsed={false}
              onItemClick={() => setSidebarOpen(false)}
              onToggleCollapse={() => setSidebarCollapsed(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
