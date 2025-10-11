"use client";

import { useState } from "react";

export default function Resumenes() {
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(25);

  const data = [
    {
      fechaEnvio: "18/08/2023",
      fechaProceso: "16/08/2023",
      tipo: "Registro de Boleta",
      fechaVenta: "16/08/2023",
      archivo: "12345678911-RC-20230818-1",
      estado: "Envío correcto",
      ticket: "1692335391392",
      estadoTicket:
        "SUNAT: El Resumen diario RC-20230818-1, ha sido aceptado",
      creadoPor: "Admin TPV",
      observaciones: "",
    },
    {
      fechaEnvio: "18/08/2023",
      fechaProceso: "16/08/2023",
      tipo: "Anulación de Factura",
      fechaVenta: "03/08/2023",
      archivo: "12345678911-RA-20230818-1",
      estado: "Envío correcto",
      ticket: "1692335393635",
      estadoTicket:
        "SUNAT: La Comunicación de baja RA-20230818-1, ha sido aceptada",
      creadoPor: "Admin TPV",
      observaciones: "",
    },
    {
      fechaEnvio: "27/09/2022",
      fechaProceso: "26/09/2022",
      tipo: "Registro de Boleta",
      fechaVenta: "26/09/2022",
      archivo: "12345678911-RC-20220927-1",
      estado: "Envío correcto",
      ticket: "1664333744768",
      estadoTicket:
        "El Resumen diario RC-20220927-1, ha sido aceptado",
      creadoPor: "Demo FacsiSoft",
      observaciones: "",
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
      {/* Título y controles superiores */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-3">
        <h1 className="text-2xl font-bold text-gray-900">
          Resúmenes Pendientes
        </h1>

        <div className="flex items-center gap-4">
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

          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">Buscar:</label>
            <input
              type="text"
              placeholder="Buscar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#004785]"
            />
          </div>
        </div>
      </div>

      {/* Tabla de datos */}
      <div className="border rounded-lg bg-white shadow-sm overflow-x-auto">
        <table className="min-w-full text-sm text-gray-700">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 font-semibold">Fecha de envío</th>
              <th className="p-3 font-semibold">Fecha de proceso</th>
              <th className="p-3 font-semibold">Tipo</th>
              <th className="p-3 font-semibold">Fecha de venta</th>
              <th className="p-3 font-semibold">Nombre de archivo</th>
              <th className="p-3 font-semibold">Estado</th>
              <th className="p-3 font-semibold">Ticket</th>
              <th className="p-3 font-semibold">Estado Ticket</th>
              <th className="p-3 font-semibold">Creado por</th>
              <th className="p-3 font-semibold">Observaciones</th>
              <th className="p-3 font-semibold text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.fechaEnvio}</td>
                <td className="p-3">{item.fechaProceso}</td>
                <td className="p-3">{item.tipo}</td>
                <td className="p-3">{item.fechaVenta}</td>
                <td className="p-3">{item.archivo}</td>
                <td className="p-3">{item.estado}</td>
                <td className="p-3">{item.ticket}</td>
                <td className="p-3">{item.estadoTicket}</td>
                <td className="p-3">{item.creadoPor}</td>
                <td className="p-3">{item.observaciones}</td>
                <td className="p-3 text-center">
                  <button className="text-[#004785] font-medium hover:underline">
                    Ver detalle
                  </button>
                </td>
              </tr>
            ))}

            {filteredData.length === 0 && (
              <tr>
                <td colSpan={11} className="text-center text-gray-500 p-4">
                  No se encontraron resultados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pie de tabla */}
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
