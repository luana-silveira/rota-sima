import React, { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";
import {
  TripStatus,
  AdminClient,
  QuestionnaireAnswer,
} from "../types";
import { Eye } from "lucide-react";
import { ClientModal } from "./ClientModal";

export const AdminPanel: React.FC = () => {
  const [clients, setClients] = useState<AdminClient[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedClient, setSelectedClient] =
    useState<AdminClient | null>(null);

  // 🔹 BUSCAR CLIENTES
  const fetchClients = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setClients(data);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchClients();
  }, []);

  // 🔹 ATUALIZAR STATUS
  const updateStatus = async (
    clientId: string | number,
    newStatus: TripStatus
  ) => {
    const { error } = await supabase
      .from("profiles")
      .update({ status: newStatus })
      .eq("id", clientId);

    if (error) {
      alert("Erro ao atualizar status.");
      return;
    }

    setClients((prev) =>
      prev.map((client) =>
        client.id === clientId
          ? { ...client, status: newStatus }
          : client
      )
    );
  };

  // 🔹 BUSCAR RESPOSTAS + ABRIR MODAL
  const openClientDetails = async (client: AdminClient) => {
    const { data, error } = await supabase
      .from("questionnaire_answers")
      .select("question, answer, created_at")
      .eq("profile_id", client.id)
      .order("created_at", { ascending: true });

    if (error) {
      alert("Erro ao carregar respostas.");
      return;
    }

    setSelectedClient({
      ...client,
      questionnaireAnswers: data as QuestionnaireAnswer[],
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 bg-paper">
      <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-xl p-8">
        <h1 className="text-3xl font-serif font-bold mb-8 text-gray-900">
          Painel da Rota SIMA
        </h1>

        {loading && <p className="text-gray-500">Carregando clientes...</p>}

        {!loading && clients.length === 0 && (
          <p>Nenhum cliente cadastrado ainda.</p>
        )}

        {!loading && clients.length > 0 && (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b bg-gray-50 text-left">
                <th className="py-3">Nome</th>
                <th>Status</th>
                <th>Destino</th>
                <th>Pacote</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {clients.map((client) => (
                <tr key={client.id} className="border-b">
                  <td className="py-2">{client.name}</td>

                  <td>
                    <select
                      value={client.status}
                      onChange={(e) =>
                        updateStatus(
                          client.id,
                          e.target.value as TripStatus
                        )
                      }
                      className="border rounded px-2 py-1 text-sm"
                    >
                      <option value={TripStatus.PENDING}>
                        Pendente
                      </option>
                      <option value={TripStatus.IN_PROGRESS}>
                        Em andamento
                      </option>
                      <option value={TripStatus.COMPLETED}>
                        Entregue
                      </option>
                    </select>
                  </td>

                  <td>{client.destination}</td>
                  <td>{client.selectedPackage}</td>

                  <td>
                    <button
                      onClick={() => openClientDetails(client)}
                      className="text-olive-dark hover:text-olive flex items-center gap-1"
                    >
                      <Eye className="w-4 h-4" /> Ver detalhes
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {selectedClient && (
          <ClientModal
            client={selectedClient}
            onClose={() => setSelectedClient(null)}
          />
        )}
      </div>
    </div>
  );
};
