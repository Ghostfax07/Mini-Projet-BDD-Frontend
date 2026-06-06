import React, { useState, useEffect } from "react";
import { proprietairesService } from "../../services/proprietaires";

const BienForm = ({ onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    RefBien: "",
    TypeBien: "",
    Adresse: "",
    Superficie: "",
    Prix: "",
    NumProp: "",
  });
  const [proprietaires, setProprietaires] = useState([]);

  useEffect(() => {
    fetchProprietaires();
  }, []);

  const fetchProprietaires = async () => {
    try {
      const response = await proprietairesService.getAll();
      setProprietaires(response.data);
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
        <h2 className="text-2xl font-bold mb-4">Ajouter un bien</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="RefBien"
            placeholder="Référence"
            value={formData.RefBien}
            onChange={handleChange}
            required
            className="input-field"
          />
          <select
            name="TypeBien"
            value={formData.TypeBien}
            onChange={handleChange}
            required
            className="input-field"
          >
            <option value="">Sélectionner le type</option>
            <option value="Appartement">Appartement</option>
            <option value="Maison">Maison</option>
            <option value="Local commercial">Local commercial</option>
          </select>
          <textarea
            name="Adresse"
            placeholder="Adresse"
            value={formData.Adresse}
            onChange={handleChange}
            required
            rows="2"
            className="input-field"
          />
          <input
            type="number"
            name="Superficie"
            placeholder="Superficie (m²)"
            value={formData.Superficie}
            onChange={handleChange}
            required
            className="input-field"
          />
          <input
            type="number"
            name="Prix"
            placeholder="Prix (CFA)"
            value={formData.Prix}
            onChange={handleChange}
            required
            className="input-field"
          />
          <select
            name="NumProp"
            value={formData.NumProp}
            onChange={handleChange}
            required
            className="input-field"
          >
            <option value="">Sélectionner propriétaire</option>
            {proprietaires.map((prop) => (
              <option key={prop.NumProp} value={prop.NumProp}>
                {prop.Prenom} {prop.Nom}
              </option>
            ))}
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

export default BienForm;
