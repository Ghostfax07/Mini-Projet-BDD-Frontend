import React, { useState, useEffect } from "react";
import { biensService } from "../../services/biens";
import { clientsService } from "../../services/clients";
import { agentsService } from "../../services/agents";

const ContratForm = ({ onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    DateDebut: new Date().toISOString().split("T")[0],
    LoyerMensuel: "",
    RefBien: "",
    NumClient: "",
    NumAgent: "",
  });
  const [biens, setBiens] = useState([]);
  const [clients, setClients] = useState([]);
  const [agents, setAgents] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [biensRes, clientsRes, agentsRes] = await Promise.all([
        biensService.getAll({ statut: "disponible" }),
        clientsService.getAll(),
        agentsService.getAll(),
      ]);
      setBiens(biensRes.data);
      setClients(clientsRes.data);
      setAgents(agentsRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Nouveau contrat</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="date"
            name="DateDebut"
            value={formData.DateDebut}
            onChange={handleChange}
            required
            className="input-field"
          />
          <input
            type="number"
            name="LoyerMensuel"
            placeholder="Loyer mensuel (CFA)"
            value={formData.LoyerMensuel}
            onChange={handleChange}
            required
            className="input-field"
          />
          <select
            name="RefBien"
            value={formData.RefBien}
            onChange={handleChange}
            required
            className="input-field"
          >
            <option value="">Sélectionner un bien</option>
            {biens.map((bien) => (
              <option key={bien.RefBien} value={bien.RefBien}>
                {bien.RefBien} - {bien.TypeBien} - {bien.Prix}CFA
              </option>
            ))}
          </select>
          <select
            name="NumClient"
            value={formData.NumClient}
            onChange={handleChange}
            required
            className="input-field"
          >
            <option value="">Sélectionner un client</option>
            {clients.map((client) => (
              <option key={client.NumClient} value={client.NumClient}>
                {client.Prenom} {client.Nom} - {client.TypeClient}
              </option>
            ))}
          </select>
          <select
            name="NumAgent"
            value={formData.NumAgent}
            onChange={handleChange}
            required
            className="input-field"
          >
            <option value="">Sélectionner un agent</option>
            {agents.map((agent) => (
              <option key={agent.NumAgent} value={agent.NumAgent}>
                {agent.Prenom} {agent.Nom}
              </option>
            ))}
          </select>

          <div className="flex space-x-3 pt-4">
            <button type="submit" className="btn-primary flex-1">
              Créer
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContratForm;
