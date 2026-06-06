import React, { useState } from 'react'

const BienFilters = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    type: '',
    prix_max: '',
    sup_min: '',
    statut: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFilters(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const activeFilters = {}
    Object.keys(filters).forEach(key => {
      if (filters[key]) activeFilters[key] = filters[key]
    })
    onFilter(activeFilters)
  }

  const handleReset = () => {
    setFilters({ type: '', prix_max: '', sup_min: '', statut: '' })
    onFilter({})
  }

  return (
    <div className="bg-gray-50 p-4 rounded-lg mb-6">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <select
          name="type"
          value={filters.type}
          onChange={handleChange}
          className="input-field"
        >
          <option value="">Tous types</option>
          <option value="Appartement">Appartement</option>
          <option value="Maison">Maison</option>
          <option value="Local commercial">Local commercial</option>
        </select>
        
        <input
          type="number"
          name="prix_max"
          placeholder="Prix max (CFA)"
          value={filters.prix_max}
          onChange={handleChange}
          className="input-field"
        />
        
        <input
          type="number"
          name="sup_min"
          placeholder="Surface min (m²)"
          value={filters.sup_min}
          onChange={handleChange}
          className="input-field"
        />
        
        <select
          name="statut"
          value={filters.statut}
          onChange={handleChange}
          className="input-field"
        >
          <option value="">Tous statuts</option>
          <option value="disponible">Disponible</option>
          <option value="loue">Loué</option>
          <option value="vendu">Vendu</option>
        </select>
        
        <div className="flex space-x-2">
          <button type="submit" className="btn-primary flex-1">
            Filtrer
          </button>
          <button type="button" onClick={handleReset} className="btn-secondary">
            Réinitialiser
          </button>
        </div>
      </form>
    </div>
  )
}

export default BienFilters