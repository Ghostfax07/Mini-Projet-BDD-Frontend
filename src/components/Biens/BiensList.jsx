import React, { useState, useEffect } from "react";
import { biensService } from "../../services/biens";
import BienFilters from "./BienFilters";
import BienForm from "./BienForm";
import LoadingSpinner from "../Common/LoadingSpinner";
import ErrorAlert from "../Common/ErrorAlert";

const BiensList = () => {
  const [biens, setBiens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    fetchBiens();
  }, [filters]);

  const fetchBiens = async () => {
    try {
      setLoading(true);
      const response = await biensService.getAll(filters);
      setBiens(response.data);
    } catch (err) {
      setError("Erreur lors du chargement des biens");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBien = async (bienData) => {
    try {
      await biensService.create(bienData);
      setShowForm(false);
      fetchBiens();
    } catch (err) {
      setError(err.response?.data?.error || "Erreur lors de l'ajout");
    }
  };

  const handleUpdateStatut = async (ref, newStatut) => {
    try {
      await biensService.updateStatut(ref, newStatut);
      fetchBiens();
    } catch (err) {
      setError("Erreur lors de la mise à jour");
    }
  };

  const getStatutColor = (statut) => {
    switch (statut) {
      case "disponible":
        return "bg-green-100 text-green-800";
      case "loue":
        return "bg-blue-100 text-blue-800";
      case "vendu":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Gestion des biens</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          + Ajouter un bien
        </button>
      </div>

      <ErrorAlert message={error} onClose={() => setError(null)} />

      <BienFilters onFilter={setFilters} />

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Réf.
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Adresse
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Surface
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Prix
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Statut
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Propriétaire
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {biens.map((bien) => (
              <tr key={bien.RefBien} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{bien.RefBien}</td>
                <td className="px-6 py-4">{bien.TypeBien}</td>
                <td className="px-6 py-4">{bien.Adresse}</td>
                <td className="px-6 py-4">{bien.Superficie} m²</td>
                <td className="px-6 py-4 font-medium">
                  {bien.Prix.toLocaleString()} CFA
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatutColor(bien.Statut)}`}
                  >
                    {bien.Statut}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {bien.PropPrenom} {bien.PropNom}
                </td>
                <td className="px-6 py-4">
                  {bien.Statut === "disponible" && (
                    <button
                      onClick={() => handleUpdateStatut(bien.RefBien, "loue")}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      Mettre en location
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {biens.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            Aucun bien trouvé
          </div>
        )}
      </div>

      {showForm && (
        <BienForm onSubmit={handleAddBien} onClose={() => setShowForm(false)} />
      )}
    </div>
  );
};

export default BiensList;
