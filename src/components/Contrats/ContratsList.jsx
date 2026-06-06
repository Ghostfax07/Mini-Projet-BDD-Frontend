import React, { useState, useEffect } from "react";
import { contratsService } from "../../services/contrats";
import ContratForm from "./ContratForm";
import LoadingSpinner from "../Common/LoadingSpinner";
import ErrorAlert from "../Common/ErrorAlert";

const ContratsList = () => {
  const [contrats, setContrats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchContrats();
  }, []);

  const fetchContrats = async () => {
    try {
      setLoading(true);
      const response = await contratsService.getAll();
      setContrats(response.data);
    } catch (err) {
      setError("Erreur lors du chargement des contrats");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddContrat = async (contratData) => {
    try {
      await contratsService.create(contratData);
      setShowForm(false);
      fetchContrats();
    } catch (err) {
      setError(
        err.response?.data?.error || "Erreur lors de la création du contrat",
      );
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Gestion des contrats
        </h1>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          + Nouveau contrat
        </button>
      </div>

      <ErrorAlert message={error} onClose={() => setError(null)} />

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Client
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Bien
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Début
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Fin
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Loyer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Agent
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {contrats.map((contrat) => (
              <tr key={contrat.IdContrat} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{contrat.IdContrat}</td>
                <td className="px-6 py-4">
                  {contrat.ClientPrenom} {contrat.ClientNom}
                </td>
                <td className="px-6 py-4">
                  {contrat.RefBien} - {contrat.TypeBien}
                </td>
                <td className="px-6 py-4">{contrat.DateDebut}</td>
                <td className="px-6 py-4">{contrat.DateFin || "En cours"}</td>
                <td className="px-6 py-4 font-medium">
                  {contrat.LoyerMensuel} CFA
                </td>
                <td className="px-6 py-4">
                  {contrat.AgentPrenom} {contrat.AgentNom}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {contrats.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            Aucun contrat trouvé
          </div>
        )}
      </div>

      {showForm && (
        <ContratForm
          onSubmit={handleAddContrat}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default ContratsList;
