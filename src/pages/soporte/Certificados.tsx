"use client";

import { useState } from "react";

export default function Certificados() {
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(25);

  // 🔹 Datos simulados (luego los puedes reemplazar por datos del backend PHP/MariaDB)
  const data = [
    {
      tarjeta: "5706 8097 9570 4182",
      valor: "14.00",
      cambio: "14.00",
      creadoPor: "Admin TPV",
      expirado: "21/02/2000",
    },
    {
      tarjeta: "9205 3456 7812 3459",
      valor: "50.00",
      cambio: "48.50",
      creadoPor: "Soporte 01",
      expirado: "15/10/2025",
    },
    {
      tarjeta: "3401 9087 6543 1212",
      valor: "100.00",
      cambio: "98.00",
      creadoPor: "Admin TPV",
      expirado: "30/10/2025",
    },
  ];

  // 🔍 Filtro por búsqueda
  const filteredData = data
    .filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .slice(0, entries);

  return (
    <div className="p-6">
      {/* ============================ */}
      {/* 🎫 Certificados por Vencer */}
      {/* ============================ */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-3">
        <h1 className="text-2xl font-bold text-gray-900">
          Certificados por Vencer
        </h1>

        <div className="flex items-center gap-4">
          {/* Selector de cantidad */}
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">Mostrar</label>
            <select
              value={entries}
              onChange={(e) => setEntries(Number(e.target.value))}
              className="border rounded-md p-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#004785]"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span className="text-sm text-gray-600">entradas</span>
          </div>

          {/* Buscador */}
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">Buscar:</label>
            <input
              type="text"
              placeholder="Buscar certificado..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#004785]"
            />
          </div>
        </div>
      </div>

      {/* ============================ */}
      {/* 📋 Tabla */}
      {/* ============================ */}
      <div className="border rounded-lg bg-white shadow-sm overflow-x-auto">
        <table className="min-w-full text-sm text-gray-700">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 font-semibold">Tarjetas</th>
              <th className="p-3 font-semibold">Valor</th>
              <th className="p-3 font-semibold">Cambio</th>
              <th className="p-3 font-semibold">Creado por</th>
              <th className="p-3 font-semibold">Expirado</th>
              <th className="p-3 font-semibold text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.tarjeta}</td>
                <td className="p-3">{item.valor}</td>
                <td className="p-3">{item.cambio}</td>
                <td className="p-3">{item.creadoPor}</td>
                <td className="p-3">{item.expirado}</td>
                <td className="p-3 text-center">
                  <button className="text-[#004785] font-medium hover:underline">
                    Ver detalle
                  </button>
                </td>
              </tr>
            ))}

            {filteredData.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center text-gray-500 p-4">
                  No se encontraron certificados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ============================ */}
      {/* 📄 Paginación */}
      {/* ============================ */}
      <div className="mt-4 flex justify-between items-center text-sm text-gray-600">
        <p>
          Mostrando {filteredData.length} de {data.length} registros
        </p>
        <div className="flex gap-1">
          <button className="px-3 py-1 border rounded-md hover:bg-gray-100">
            &lt;
          </button>
          <button className="px-3 py-1 border rounded-md bg-[#004785] text-white">
            1
          </button>
          <button className="px-3 py-1 border rounded-md hover:bg-gray-100">
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
