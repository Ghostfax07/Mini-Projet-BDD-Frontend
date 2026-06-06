import React, { useState } from "react";

const ClientForm = ({ onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    Nom: "",
    Prenom: "",
    Telephone: "",
    TypeClient: "Particulier",
  });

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
        <h2 className="text-2xl font-bold mb-4">Ajouter un client</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="Nom"
            placeholder="Nom"
            value={formData.Nom}
            onChange={handleChange}
            required
            className="input-field"
          />
          <input
            type="text"
            name="Prenom"
            placeholder="Prénom"
            value={formData.Prenom}
            onChange={handleChange}
            required
            className="input-field"
          />
          <input
            type="tel"
            name="Telephone"
            placeholder="Téléphone"
            value={formData.Telephone}
            onChange={handleChange}
            required
            className="input-field"
          />
          <select
            name="TypeClient"
            value={formData.TypeClient}
            onChange={handleChange}
            className="input-field"
          >
            <option value="Particulier">Particulier</option>
            <option value="Société">Société</option>
          </select>

          <div className="flex space-x-3 pt-4">
            <button type="submit" className="btn-primary flex-1">
              Ajouter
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

export default ClientForm;
