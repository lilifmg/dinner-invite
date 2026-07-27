import { useState } from "react";

import PageContainer from "../components/PageContainer";
import PrimaryButton from "../components/PrimaryButton";

type AdminOverview = {
  totalResponses: number;
  acceptedResponses: number;
};

type InvitationResponse = {
  id: string;
  invitationId: string;
  accepted: boolean;
  customSuggestion: string | null;
  note: string | null;
  createdAt: string;
  restaurants?: { id: string; name?: string }[];
};

export default function AdminPage() {
  const [token, setToken] = useState("");
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [responses, setResponses] = useState<InvitationResponse[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

const hasData =
  overview !== null || responses.length > 0;

    type ResponsesApiResponse = InvitationResponse[] | { responses: InvitationResponse[] };
    type OverviewApiResponse = AdminOverview | { overview: AdminOverview };

    const loadAdminData = async () => {
    setErrorMessage("");
    setIsLoading(true);

    try {
        const [responsesResponse, overviewResponse] = await Promise.all([
        fetch(`/api/get-responses?token=${encodeURIComponent(token)}`),
        fetch(`/api/get-admin-overview?token=${encodeURIComponent(token)}`),
        ]);

        if (!responsesResponse.ok || !overviewResponse.ok) {
        throw new Error("Unauthorized or failed to load");
        }

        const responsesData = (await responsesResponse.json()) as ResponsesApiResponse;
        const overviewData = (await overviewResponse.json()) as OverviewApiResponse;

        const parsedResponses = Array.isArray(responsesData)
        ? responsesData
        : responsesData.responses;

        const parsedOverview = "overview" in overviewData
        ? overviewData.overview
        : overviewData;

        setResponses(parsedResponses);
        setOverview(parsedOverview);
    } catch {
        setErrorMessage("Não consegui carregar o admin. Confirma o token.");
        setResponses([]);
        setOverview(null);
    } finally {
        setIsLoading(false);
    }
    };

  const restaurantLabel = (response: InvitationResponse) => {
    if (response.restaurants && response.restaurants.length > 0) {
      return response.restaurants.map((r) => r.name ?? r.id).join(", ");
    }

    return "Sem restaurantes associados";
  };

  return (
    <PageContainer>
      <div className="w-full max-w-4xl rounded-3xl border border-white/70 bg-white/75 p-6 shadow-2xl backdrop-blur-md sm:p-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-pink-500">
            Admin
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-800">
            Respostas do convite
          </h1>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="password"
            value={token}
            onChange={(event) => setToken(event.target.value)}
            placeholder="Token de administrador"
            className="w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 outline-none transition focus:border-pink-300 focus:ring-4 focus:ring-pink-100"
          />

          <PrimaryButton type="button" onClick={loadAdminData}>
            {isLoading ? "A carregar..." : "Abrir"}
          </PrimaryButton>
        </div>

        {errorMessage ? (
          <p className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {errorMessage}
          </p>
        ) : null}

        {overview ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-sm text-slate-500">Total de respostas</p>
              <p className="mt-1 text-2xl font-bold text-slate-800">
                {overview.totalResponses}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-sm text-slate-500">Respostas aceites</p>
              <p className="mt-1 text-2xl font-bold text-slate-800">
                {overview.acceptedResponses}
              </p>
            </div>
          </div>
        ) : null}

        {hasData ? (
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">
                      Data
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">
                      Restaurantes
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">
                      Sugestão
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">
                      Nota
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {responses.map((response) => (
                    <tr key={response.id}>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {new Date(response.createdAt).toLocaleString("pt-PT")}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {restaurantLabel(response)}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {response.customSuggestion ?? "-"}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {response.note ?? "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <p className="mt-8 text-center text-sm text-slate-500">
            Introduz o token para ver as respostas.
          </p>
        )}
      </div>
    </PageContainer>
  );
}