import React, { useState, useEffect } from "react";
import { visitesService } from "../../services/visites";
import VisiteForm from "./VisiteForm";
import LoadingSpinner from "../Common/LoadingSpinner";
import ErrorAlert from "../Common/ErrorAlert";

const VisitesList = () => {
  const [visites, setVisites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchVisites();
  }, []);

  const fetchVisites = async () => {
    try {
      setLoading(true);
      const response = await visitesService.getAll();
      setVisites(response.data);
    } catch (err) {
      setError("Erreur lors du chargement des visites");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddVisite = async (visiteData) => {
    try {
      await visitesService.create(visiteData);
      setShowForm(false);
      fetchVisites();
    } catch (err) {
      setError(err.response?.data?.error || "Erreur lors de l'enregistrement");
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Gestion des visites
        </h1>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          + Planifier une visite
        </button>
      </div>

      <ErrorAlert message={error} onClose={() => setError(null)} />

      <div className="space-y-4">
        {visites.map((visite) => (
          <div
            key={visite.IdVisite}
            className="bg-white rounded-xl shadow-md p-6"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold">
                  Visite du {visite.DateVisite}
                </h3>
                <p className="text-gray-600 mt-1">
                  Bien: {visite.RefBien} - {visite.TypeBien} - {visite.Adresse}
                </p>
                <p className="text-gray-600">
                  Client: {visite.ClientPrenom} {visite.ClientNom}
                </p>
                <p className="text-gray-600">
                  Agent: {visite.AgentPrenom} {visite.AgentNom}
                </p>
                {visite.Observation && (
                  <p className="text-gray-500 mt-2 text-sm italic">
                    Note: {visite.Observation}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
        {visites.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            Aucune visite programmée
          </div>
        )}
      </div>

      {showForm && (
        <VisiteForm
          onSubmit={handleAddVisite}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default VisitesList;
