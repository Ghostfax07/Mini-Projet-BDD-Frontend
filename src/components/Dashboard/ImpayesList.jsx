import React from "react";

const ImpayesList = ({ impayes }) => {
  if (!impayes || impayes.length === 0) {
    return (
      <div className="text-center text-gray-500 py-8">
        ✅ Aucun impayé ce mois-ci
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Client
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Bien
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Loyer
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {impayes.map((impaye, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="px-6 py-4">
                {impaye.Prenom} {impaye.Nom}
              </td>
              <td className="px-6 py-4">{impaye.RefBien}</td>
              <td className="px-6 py-4 font-medium text-red-600">
                {impaye.LoyerMensuel} CFA
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ImpayesList;
