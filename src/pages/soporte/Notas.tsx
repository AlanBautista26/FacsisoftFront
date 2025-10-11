"use client";

import { useState } from "react";

export default function Notas() {
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(25);

  // 🧾 Datos de ejemplo (puedes luego reemplazarlos por datos reales desde PHP/MariaDB)
  const data = [
    {
      fecha: "29/08/2024 04:24:12 PM",
      cliente: "JALMA SOLUCIONES INTEGRALES S.A.C.",
      moneda: "PEN",
      numero: "FC01-0000036",
      tipo: "Anulación de la operación",
      referencia: "F008-0000152",
      motivo: "Error en importe",
      estadoSunat: "Rechazado",
    },
    {
      fecha: "31/03/2024 06:16:28 PM",
      cliente: "JALMA SOLUCIONES INTEGRALES S.A.C.",
      moneda: "PEN",
      numero: "BC01-0000003",
      tipo: "Devolución total",
      referencia: "B008-0000121",
      motivo: "Producto devuelto por el cliente",
      estadoSunat: "Procesado",
    },
    {
      fecha: "04/10/2023 11:19:51 PM",
      cliente: "ACTEC PERU S.A.C.",
      moneda: "PEN",
      numero: "FC01-0000035",
      tipo: "Descuento global",
      referencia: "F008-0000127",
      motivo: "Aplicación de descuento general",
      estadoSunat: "Procesado",
    },
    {
      fecha: "03/05/2023 08:33:20 AM",
      cliente: "PONTE TRUJILLO ALEXANDER KENY",
      moneda: "PEN",
      numero: "FC01-0000031",
      tipo: "Descuento global",
      referencia: "F008-0000114",
      motivo: "Descuento por promoción",
      estadoSunat: "Rechazado",
    },
  ];

  // 🔍 Filtrado por búsqueda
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
      {/* 🧾 Notas de Crédito */}
      {/* ============================ */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-3">
        <h1 className="text-2xl font-bold text-gray-900">Notas de Crédito</h1>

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
              placeholder="Buscar nota..."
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
              <th className="p-3 font-semibold">Fecha</th>
              <th className="p-3 font-semibold">Cliente</th>
              <th className="p-3 font-semibold">Moneda</th>
              <th className="p-3 font-semibold">N° Nota de Crédito</th>
              <th className="p-3 font-semibold">Tipo de Nota</th>
              <th className="p-3 font-semibold">Comprobante Ref.</th>
              <th className="p-3 font-semibold">Motivo o Sustento</th>
              <th className="p-3 font-semibold">Estado SUNAT</th>
              <th className="p-3 font-semibold text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.fecha}</td>
                <td className="p-3">{item.cliente}</td>
                <td className="p-3">{item.moneda}</td>
                <td className="p-3">{item.numero}</td>
                <td className="p-3">{item.tipo}</td>
                <td className="p-3">{item.referencia}</td>
                <td className="p-3">{item.motivo}</td>
                <td
                  className={`p-3 font-medium ${
                    item.estadoSunat === "Rechazado"
                      ? "text-red-600"
                      : "text-green-600"
                  }`}
                >
                  {item.estadoSunat}
                </td>
                <td className="p-3 text-center">
                  <button className="text-[#004785] font-medium hover:underline">
                    Ver detalle
                  </button>
                </td>
              </tr>
            ))}

            {filteredData.length === 0 && (
              <tr>
                <td colSpan={9} className="text-center text-gray-500 p-4">
                  No se encontraron notas de crédito.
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
