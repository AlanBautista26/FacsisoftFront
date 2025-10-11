"use client"
import { useState } from "react"

export default function GerenciaDocumentos() {
  const [search, setSearch] = useState("")

  const data = [
    { nombre: "ABC AEROLINEAS S.A DE C.V.", tipoPersona: "Juridica", tipoDocumento: "RUC", telefono: "", correo: "", numeroDocumento: "20601150477", ruc: "", tipoCliente: "" },
    { nombre: "AEROVIAS DE MEXICO SA DE CV", tipoPersona: "Juridica", tipoDocumento: "RUC", telefono: "", correo: "", numeroDocumento: "20307246741", ruc: "", tipoCliente: "" },
    { nombre: "alexander sac", tipoPersona: "Juridica", tipoDocumento: "RUC", telefono: "", correo: "", numeroDocumento: "20986986476", ruc: "", tipoCliente: "" },
    { nombre: "ANDRES AVELINO JARA MAYLLE", tipoPersona: "Natural", tipoDocumento: "DNI", telefono: "", correo: "", numeroDocumento: "22414301", ruc: "", tipoCliente: "" },
    { nombre: "AVIANCA PER+ S.A.", tipoPersona: "Juridica", tipoDocumento: "RUC", telefono: "", correo: "", numeroDocumento: "20348858182", ruc: "", tipoCliente: "" },
  ]

  const filteredData = data.filter(item => item.nombre.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Lista de Clientes</h1>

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
              <th className="p-3 text-left">Nombre</th>
              <th className="p-3 text-left">Tipo de Persona</th>
              <th className="p-3 text-left">Tipo de Documento</th>
              <th className="p-3 text-left">Teléfono</th>
              <th className="p-3 text-left">Correo electrónico</th>
              <th className="p-3 text-left">Número de Documento</th>
              <th className="p-3 text-left">RUC</th>
              <th className="p-3 text-left">Tipo de Cliente</th>
              <th className="p-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.nombre}</td>
                <td className="p-3">{item.tipoPersona}</td>
                <td className="p-3">{item.tipoDocumento}</td>
                <td className="p-3">{item.telefono}</td>
                <td className="p-3">{item.correo}</td>
                <td className="p-3">{item.numeroDocumento}</td>
                <td className="p-3">{item.ruc}</td>
                <td className="p-3">{item.tipoCliente}</td>
                <td className="p-3 text-center">
                  <button className="text-[#004785] font-medium hover:underline">Ver</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
