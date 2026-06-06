import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Dashboard from "./components/Dashboard/Dashboard";
import BiensList from "./components/Biens/BiensList";
import ClientsList from "./components/Clients/ClientsList";
import ContratsList from "./components/Contrats/ContratsList";
import VisitesList from "./components/Visites/VisitesList";
import PaiementsList from "./components/Paiements/PaiementsList";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/biens" element={<BiensList />} />
          <Route path="/clients" element={<ClientsList />} />
          <Route path="/contrats" element={<ContratsList />} />
          <Route path="/visites" element={<VisitesList />} />
          <Route path="/paiements" element={<PaiementsList />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
