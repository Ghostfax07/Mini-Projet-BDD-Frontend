import React from "react";

const ClientHistorique = ({ client, onClose }) => {
  const { visites = [], contrats = [] } = client.historique || {};

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
      <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">
            Historique - {client.Prenom} {client.Nom}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Visites */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">📅 Visites effectuées</h3>
          {visites.length > 0 ? (
            <div className="space-y-3">
              {visites.map((visite) => (
                <div
                  key={visite.IdVisite}
                  className="border-l-4 border-blue-500 pl-4 py-2"
                >
                  <p className="font-medium">{visite.DateVisite}</p>
                  <p className="text-sm text-gray-600">
                    Bien: {visite.RefBien} - {visite.TypeBien}
                  </p>
                  <p className="text-sm text-gray-600">
                    Agent: {visite.AgentPrenom} {visite.AgentNom}
                  </p>
                  {visite.Observation && (
                    <p className="text-sm text-gray-500 mt-1">
                      Note: {visite.Observation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">Aucune visite</p>
          )}
        </div>

        {/* Contrats */}
        <div>
          <h3 className="text-lg font-semibold mb-3">📄 Contrats</h3>
          {contrats.length > 0 ? (
            <div className="space-y-3">
              {contrats.map((contrat) => (
                <div
                  key={contrat.IdContrat}
                  className="border-l-4 border-green-500 pl-4 py-2"
                >
                  <p className="font-medium">Contrat #{contrat.IdContrat}</p>
                  <p className="text-sm text-gray-600">
                    Bien: {contrat.RefBien} - {contrat.TypeBien}
                  </p>
                  <p className="text-sm text-gray-600">
                    Période: {contrat.DateDebut}{" "}
                    {contrat.DateFin ? `au ${contrat.DateFin}` : "à ce jour"}
                  </p>
                  <p className="text-sm text-gray-600">
                    Loyer: {contrat.LoyerMensuel} CFA | Caution: {contrat.Caution}{" "}
                    CFA
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">Aucun contrat</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientHistorique;
