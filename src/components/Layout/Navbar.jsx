import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const navigation = [
    { name: "Tableau de bord", href: "/", icon: "📊" },
    { name: "Biens", href: "/biens", icon: "🏠" },
    { name: "Clients", href: "/clients", icon: "👥" },
    { name: "Contrats", href: "/contrats", icon: "📄" },
    { name: "Visites", href: "/visites", icon: "📅" },
    { name: "Paiements", href: "/paiements", icon: "💰" },
  ];

  return (
    <nav className="bg-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🏢</span>
            <span className="font-bold text-xl">Agence Immobilière</span>
            <span className="text-sm bg-blue-600 px-2 py-1 rounded">
              GLSI 2026
            </span>
          </div>
          <div className="flex space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.href
                    ? "bg-blue-900 text-white"
                    : "text-blue-100 hover:bg-blue-700"
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
