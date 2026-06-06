import React, { useState, useEffect } from 'react'
import { contratsService } from '../../services/contrats'

const PaiementForm = ({ onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    IdContrat: '',
    Mois: new Date().getMonth() + 1,
    Annee: new Date().getFullYear(),
    Montant: '',
    DatePaiement: new Date().toISOString().split('T')[0]
  })
  const [contrats, setContrats] = useState([])

  useEffect(() => {
    fetchContrats()
  }, [])

  const fetchContrats = async () => {
    try {
      const response = await contratsService.getAll()
      // Filtrer les contrats actifs (sans date de fin)
      const contratsActifs = response.data.filter(c => !c.DateFin)
      setContrats(contratsActifs)
    } catch (err) {
      console.error(err)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Enregistrer un paiement</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <select
            name="IdContrat"
            value={formData.IdContrat}
            onChange={handleChange}
            required
            className="input-field"
          >
            <option value="">Sélectionner un contrat</option>
            {contrats.map(contrat => (
              <option key={contrat.IdContrat} value={contrat.IdContrat}>
                #{contrat.IdContrat} - {contrat.ClientPrenom} {contrat.ClientNom} - {contrat.RefBien} ({contrat.LoyerMensuel}CFA)
              </option>
            ))}
          </select>
          
          <div className="grid grid-cols-2 gap-4">
            <select
              name="Mois"
              value={formData.Mois}
              onChange={handleChange}
              required
              className="input-field"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                <option key={m} value={m}>{m.toString().padStart(2, '0')}</option>
              ))}
            </select>
            <input
              type="number"
              name="Annee"
              value={formData.Annee}
              onChange={handleChange}
              required
              className="input-field"
            />
          </div>
          
          <input
            type="number"
            name="Montant"
            placeholder="Montant (CFA)"
            value={formData.Montant}
            onChange={handleChange}
            required
            className="input-field"
          />
          
          <input
            type="date"
            name="DatePaiement"
            value={formData.DatePaiement}
            onChange={handleChange}
            required
            className="input-field"
          />
          
          <div className="flex space-x-3 pt-4">
            <button type="submit" className="btn-primary flex-1">Enregistrer</button>
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Annuler</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PaiementForm