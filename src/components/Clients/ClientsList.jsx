import React, { useState, useEffect } from "react";
import { clientsService } from "../../services/clients";
import ClientForm from "./ClientForm";
import ClientHistorique from "./ClientHistorique";
import LoadingSpinner from "../Common/LoadingSpinner";
import ErrorAlert from "../Common/ErrorAlert";

const ClientsList = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const response = await clientsService.getAll();
      setClients(response.data);
    } catch (err) {
      setError("Erreur lors du chargement des clients");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddClient = async (clientData) => {
    try {
      await clientsService.create(clientData);
      setShowForm(false);
      fetchClients();
    } catch (err) {
      setError(err.response?.data?.error || "Erreur lors de l'ajout");
    }
  };

  const handleViewHistorique = async (client) => {
    try {
      const response = await clientsService.getHistorique(client.NumClient);
      setSelectedClient({ ...client, historique: response.data });
    } catch (err) {
      setError("Erreur lors du chargement de l'historique");
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Gestion des clients
        </h1>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          + Ajouter un client
        </button>
      </div>

      <ErrorAlert message={error} onClose={() => setError(null)} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clients.map((client) => (
          <div
            key={client.NumClient}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold">
                  {client.Prenom} {client.Nom}
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  {client.TypeClient}
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  📞 {client.Telephone}
                </p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleViewHistorique(client)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  📋 Historique
                </button>
              </div>
            </div>
          </div>
        ))}
        {clients.length === 0 && (
          <div className="col-span-full text-center py-8 text-gray-500">
            Aucun client trouvé
          </div>
        )}
      </div>

      {showForm && (
        <ClientForm
          onSubmit={handleAddClient}
          onClose={() => setShowForm(false)}
        />
      )}

      {selectedClient && (
        <ClientHistorique
          client={selectedClient}
          onClose={() => setSelectedClient(null)}
        />
      )}
    </div>
  );
};

export default ClientsList;
