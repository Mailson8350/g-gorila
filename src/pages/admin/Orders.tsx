import { useState } from "react";
import { Trash2, CheckCircle2, XCircle, Search } from "lucide-react";
import { useAdminList } from "../../hooks/useAdminList";
import AdminErrorBanner from "../../components/admin/AdminErrorBanner";
import { adminFetch } from "../../lib/adminApi";

interface Pedido {
  id: number;
  nome_cliente: string;
  email_cliente: string;
  telefone: string;
  itens: string;
  total: number;
  status: string;
  data: string;
  codigo_confirmacao: string | null;
}

export default function AdminOrders() {
  const { data: pedidos, loading, error, refresh } = useAdminList<Pedido>("/api/admin/pedidos");
  const [codigoPesquisa, setCodigoPesquisa] = useState("");
  const codigoNormalizado = codigoPesquisa.replace(/[\s-]/g, "").toUpperCase();
  const pedidosFiltrados = codigoNormalizado
    ? pedidos.filter((pedido) => pedido.codigo_confirmacao?.includes(codigoNormalizado))
    : pedidos;

  const updateStatus = async (id: number, status: string) => {
    const res = await adminFetch(`/api/admin/pedidos/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    if (res.ok) refresh();
  };

  const deletePedido = async (id: number) => {
    if (!confirm("Eliminar pedido?")) return;
    const res = await adminFetch(`/api/admin/pedidos/${id}`, { method: "DELETE" });
    if (res.ok) refresh();
  };

  const parseItens = (raw: string) => {
    try {
      return JSON.parse(raw) as { nome: string; quantidade: number; preco: number }[];
    } catch {
      return [];
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black uppercase italic tracking-tighter text-zinc-900 dark:text-white">Pedidos da Loja</h1>
        <p className="text-zinc-500 dark:text-zinc-400 dark:text-zinc-500 font-medium">
          Pedidos do carrinho. A pesquisa por código encontra pedidos ainda não confirmados. Total: <strong>{pedidos.length}</strong>
        </p>
      </div>

      {error && <AdminErrorBanner message={error} onRetry={refresh} />}

      <label className="relative block max-w-xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
        <input
          type="search"
          value={codigoPesquisa}
          onChange={(event) => setCodigoPesquisa(event.target.value)}
          placeholder="Pesquisar código de confirmação"
          aria-label="Pesquisar pedido pelo código de confirmação"
          className="w-full rounded-2xl border border-zinc-200 bg-white py-3.5 pl-11 pr-4 font-mono text-sm uppercase tracking-wider outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
        />
      </label>

      <div className="bg-white dark:bg-zinc-900 rounded-[2rem] shadow-sm border border-zinc-100 dark:border-zinc-800 overflow-hidden">
        {loading ? (
          <p className="p-8 text-zinc-400 dark:text-zinc-500 font-bold">A carregar...</p>
        ) : pedidos.length === 0 && !error ? (
          <p className="p-12 text-center text-zinc-400 dark:text-zinc-500 font-bold italic">Nenhum pedido registado.</p>
        ) : pedidosFiltrados.length === 0 ? (
          <p className="p-12 text-center text-zinc-400 dark:text-zinc-500 font-bold">
            Nenhum pedido pendente encontrado com este código.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-zinc-50/50 dark:bg-zinc-800/50 border-b border-zinc-100 dark:border-zinc-800">
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Cliente</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Itens</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Total</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Código</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Status</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {pedidosFiltrados.map((p) => (
                  <tr key={p.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                    <td className="px-6 py-4">
                      <div className="font-bold">{p.nome_cliente}</div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400 dark:text-zinc-500">{p.email_cliente}</div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400 dark:text-zinc-500">{p.telefone}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-zinc-600 dark:text-zinc-300 max-w-xs">
                      {parseItens(p.itens).map((i, idx) => (
                        <div key={idx}>
                          {i.quantidade}x {i.nome}
                        </div>
                      ))}
                    </td>
                    <td className="px-6 py-4 font-mono font-bold">{p.total.toLocaleString()} FCFA</td>
                    <td className="px-6 py-4">
                      {p.codigo_confirmacao ? (
                        <code className="rounded-lg bg-zinc-100 px-2 py-1 font-mono text-xs font-bold tracking-wider dark:bg-zinc-800">
                          {p.codigo_confirmacao}
                        </code>
                      ) : (
                        <span className="text-xs font-semibold text-zinc-400">
                          {p.status === "concluido" ? "Utilizado" : "—"}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                          p.status === "concluido"
                            ? "bg-[#D6EADD] text-sucesso"
                            : p.status === "cancelado"
                              ? "bg-[#F6DCDC] text-erro"
                              : "bg-primary-light text-secondary"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => updateStatus(p.id, "concluido")}
                          className="p-2 text-sucesso hover:bg-[#E8F3ED] rounded-lg"
                          title="Concluir"
                        >
                          <CheckCircle2 size={18} />
                        </button>
                        <button
                          onClick={() => updateStatus(p.id, "cancelado")}
                          className="p-2 text-primary-hover hover:bg-primary-light rounded-lg"
                          title="Cancelar"
                        >
                          <XCircle size={18} />
                        </button>
                        <button
                          onClick={() => deletePedido(p.id)}
                          className="p-2 text-erro hover:bg-[#FAE9E9] rounded-lg"
                          title="Eliminar"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
