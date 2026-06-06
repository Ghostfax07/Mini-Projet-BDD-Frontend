import React, { useState, useEffect } from "react";
import { dashboardService } from "../../services/dashboard";
import StatCard from "./StatCard";
import ImpayesList from "./ImpayesList";
import LoadingSpinner from "../Common/LoadingSpinner";
import ErrorAlert from "../Common/ErrorAlert";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const response = await dashboardService.getDashboard();
      setData(response.data);
    } catch (err) {
      setError("Erreur lors du chargement des données");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  const biensData = data?.biens
    ? [
        { name: "Disponibles", value: data.biens.disponibles },
        { name: "Loués", value: data.biens.loues },
        { name: "Vendus", value: data.biens.vendus },
      ]
    : [];

  const COLORS = ["#10B981", "#3B82F6", "#EF4444"];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Tableau de bord</h1>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Biens disponibles"
          value={data?.biens?.disponibles || 0}
          icon="🏠"
          color="green"
        />
        <StatCard
          title="Biens loués"
          value={data?.biens?.loues || 0}
          icon="🔑"
          color="blue"
        />
        <StatCard
          title="Contrats actifs"
          value={data?.contrats_actifs || 0}
          icon="📄"
          color="yellow"
        />
        <StatCard
          title="Paiements du mois"
          value={`${data?.finances?.nb_paiements || 0}`}
          icon="💰"
          color="purple"
        />
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Distribution des biens</h2>
          <PieChart width={400} height={300}>
            <Pie
              data={biensData}
              cx={200}
              cy={150}
              innerRadius={60}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              label
            >
              {biensData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Finances du mois</h2>
          <div className="text-center py-8">
            <p className="text-4xl font-bold text-blue-600">
              {data?.finances?.total_mois?.toLocaleString() || 0} CFA
            </p>
            <p className="text-gray-500 mt-2">
              Total des loyers perçus ce mois
            </p>
          </div>
        </div>
      </div>

      {/* Impayés */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <span className="text-red-600 mr-2">⚠️</span>
          Impayés du mois
        </h2>
        <ImpayesList impayes={data?.impayes || []} />
      </div>
    </div>
  );
};

export default Dashboard;
