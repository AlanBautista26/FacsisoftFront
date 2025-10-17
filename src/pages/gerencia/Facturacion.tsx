"use client"
import { useState } from "react"

export default function GerenciaFacturacion() {
  const [search, setSearch] = useState("")

  const data = [
    { fecha: "2025-07-10 16:21:02", tipoComprobante: "Factura", numeroComprobante: "F008-0000170", cliente: "JP PRODUCCIONES GENERALES E.I.R.L.", moneda: "PEN", total: 5000, impuesto: 762.71, descuento: 0, granTotal: 5000, estado: "Activo" },
    { fecha: "2025-09-09 12:40:36", tipoComprobante: "Boleta", numeroComprobante: "B008-0000128", cliente: "JALMA SOLUCIONES INTEGRALES S.A.C.", moneda: "PEN", total: 22.7, impuesto: 3.46, descuento: 0, granTotal: 22.7, estado: "Activo" },
    { fecha: "2025-09-09 12:47:20", tipoComprobante: "Boleta", numeroComprobante: "B008-0000129", cliente: "JALMA SOLUCIONES INTEGRALES S.A.C.", moneda: "PEN", total: 6.2, impuesto: 0.95, descuento: 0, granTotal: 6.2, estado: "Activo" },
    { fecha: "2025-09-09 13:08:45", tipoComprobante: "Boleta", numeroComprobante: "B008-0000130", cliente: "JALMA SOLUCIONES INTEGRALES S.A.C.", moneda: "PEN", total: 4.5, impuesto: 0.69, descuento: 0, granTotal: 4.5, estado: "Activo" },
  ]

  const filteredData = data.filter(item => item.cliente.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Informe de Ventas</h1>

      {/* Filtros simulados */}
      <div className="mb-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <input type="text" placeholder="Seleccionar Cliente" className="border rounded p-2 w-full" />
        <select className="border rounded p-2 w-full">
          <option>Todos</option>
          <option>Usuario 1</option>
          <option>Usuario 2</option>
        </select>
        <input type="date" className="border rounded p-2 w-full" />
        <input type="date" className="border rounded p-2 w-full" />
        <select className="border rounded p-2 w-full">
          <option>Activo</option>
          <option>Inactivo</option>
        </select>
        <input type="text" placeholder="Seleccione local" className="border rounded p-2 w-full" />
        <select className="border rounded p-2 w-full">
          <option>Facturas</option>
          <option>Boletas</option>
          <option>Notas de venta</option>
        </select>
      </div>

      {/* Buscador */}
      <div className="mb-4 flex justify-end">
        <input
          type="text"
          placeholder="Buscar..."
          className="border rounded p-2 w-64"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto border rounded-lg">
        <table className="min-w-full text-sm text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Fecha</th>
              <th className="p-3 text-left">Tipo Comprobante</th>
              <th className="p-3 text-left">N° Comprobante</th>
              <th className="p-3 text-left">Cliente</th>
              <th className="p-3 text-left">Moneda</th>
              <th className="p-3 text-left">Total</th>
              <th className="p-3 text-left">Impuesto</th>
              <th className="p-3 text-left">Descuento</th>
              <th className="p-3 text-left">Gran Total</th>
              <th className="p-3 text-left">Estado</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.fecha}</td>
                <td className="p-3">{item.tipoComprobante}</td>
                <td className="p-3">{item.numeroComprobante}</td>
                <td className="p-3">{item.cliente}</td>
                <td className="p-3">{item.moneda}</td>
                <td className="p-3">{item.total.toLocaleString()}</td>
                <td className="p-3">{item.impuesto.toLocaleString()}</td>
                <td className="p-3">{item.descuento.toLocaleString()}</td>
                <td className="p-3">{item.granTotal.toLocaleString()}</td>
                <td className="p-3">{item.estado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
