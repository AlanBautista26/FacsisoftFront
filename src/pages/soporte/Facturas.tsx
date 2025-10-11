"use client";

import { useState } from "react";

export default function Facturas() {
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(25);

  // 🧾 Datos de ejemplo (puedes luego reemplazarlos por los del backend)
  const data = [
    {
      fechaEmision: "09/10/2025",
      cliente: "Empresa ABC S.A.C",
      ruc: "20123456789",
      numero: "F001-10258",
      monto: "1,250.00",
      estadoSunat: "Rechazada",
      motivo: "Error en RUC del cliente",
      ticket: "202510091234",
      usuario: "Admin TPV",
    },
    {
      fechaEmision: "08/10/2025",
      cliente: "TechStart Ltd.",
      ruc: "20555678911",
      numero: "F001-10232",
      monto: "980.50",
      estadoSunat: "Rechazada",
      motivo: "Monto inconsistente",
      ticket: "202510081042",
      usuario: "Admin TPV",
    },
    {
      fechaEmision: "05/10/2025",
      cliente: "Servicios Global S.R.L.",
      ruc: "20677888991",
      numero: "F001-10198",
      monto: "3,420.00",
      estadoSunat: "Rechazada",
      motivo: "Error en descripción del ítem",
      ticket: "202510051458",
      usuario: "Soporte",
    },
  ];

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
      {/* 📄 Facturas Rechazadas */}
      {/* ============================ */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-3">
        <h1 className="text-2xl font-bold text-gray-900">
          Facturas Rechazadas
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
              placeholder="Buscar factura..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#004785]"
            />
          </div>
        </div>
      </div>

      {/* ============================ */}
      {/* 🧾 Tabla */}
      {/* ============================ */}
      <div className="border rounded-lg bg-white shadow-sm overflow-x-auto">
        <table className="min-w-full text-sm text-gray-700">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 font-semibold">Fecha Emisión</th>
              <th className="p-3 font-semibold">Cliente</th>
              <th className="p-3 font-semibold">RUC</th>
              <th className="p-3 font-semibold">N° Factura</th>
              <th className="p-3 font-semibold text-right">Monto (S/)</th>
              <th className="p-3 font-semibold">Estado SUNAT</th>
              <th className="p-3 font-semibold">Motivo de Rechazo</th>
              <th className="p-3 font-semibold">Ticket</th>
              <th className="p-3 font-semibold">Creado por</th>
              <th className="p-3 font-semibold text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.fechaEmision}</td>
                <td className="p-3">{item.cliente}</td>
                <td className="p-3">{item.ruc}</td>
                <td className="p-3">{item.numero}</td>
                <td className="p-3 text-right">{item.monto}</td>
                <td className="p-3 text-red-600 font-medium">{item.estadoSunat}</td>
                <td className="p-3">{item.motivo}</td>
                <td className="p-3">{item.ticket}</td>
                <td className="p-3">{item.usuario}</td>
                <td className="p-3 text-center">
                  <button className="text-[#004785] font-medium hover:underline">
                    Ver detalle
                  </button>
                </td>
              </tr>
            ))}

            {filteredData.length === 0 && (
              <tr>
                <td colSpan={10} className="text-center text-gray-500 p-4">
                  No se encontraron facturas rechazadas.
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
