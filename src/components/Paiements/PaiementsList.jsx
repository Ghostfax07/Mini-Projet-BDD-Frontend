import React, { useState, useEffect } from "react";
import { paiementsService } from "../../services/paiements";
import PaiementForm from "./PaiementForm";
import LoadingSpinner from "../Common/LoadingSpinner";
import ErrorAlert from "../Common/ErrorAlert";

const PaiementsList = () => {
  const [paiements, setPaiements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchPaiements();
  }, []);

  const fetchPaiements = async () => {
    try {
      setLoading(true);
      const response = await paiementsService.getAll();
      setPaiements(response.data);
    } catch (err) {
      setError("Erreur lors du chargement des paiements");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPaiement = async (paiementData) => {
    try {
      await paiementsService.create(paiementData);
      setShowForm(false);
      fetchPaiements();
    } catch (err) {
      setError(err.response?.data?.error || "Erreur lors de l'enregistrement");
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Gestion des paiements
        </h1>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          + Enregistrer un paiement
        </button>
      </div>

      <ErrorAlert message={error} onClose={() => setError(null)} />

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Client
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Bien
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Mois
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Montant
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paiements.map((paiement) => (
              <tr key={paiement.IdPaiement} className="hover:bg-gray-50">
                <td className="px-6 py-4">{paiement.DatePaiement}</td>
                <td className="px-6 py-4">
                  {paiement.ClientPrenom} {paiement.ClientNom}
                </td>
                <td className="px-6 py-4">{paiement.RefBien}</td>
                <td className="px-6 py-4">
                  {paiement.Mois}/{paiement.Annee}
                </td>
                <td className="px-6 py-4 font-medium text-green-600">
                  {paiement.Montant} CFA
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {paiements.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            Aucun paiement enregistré
          </div>
        )}
      </div>

      {showForm && (
        <PaiementForm
          onSubmit={handleAddPaiement}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default PaiementsList;
