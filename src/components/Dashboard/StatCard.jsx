import React from "react";

const StatCard = ({ title, value, icon, color }) => {
  const colors = {
    blue: "bg-blue-500",
    green: "bg-green-500",
    yellow: "bg-yellow-500",
    red: "bg-red-500",
    purple: "bg-purple-500",
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <div
          className={`${colors[color]} p-3 rounded-full text-white text-2xl`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
