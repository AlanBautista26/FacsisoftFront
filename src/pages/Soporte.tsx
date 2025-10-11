"use client"

// ========================================
// 📦 1. IMPORTS
// ========================================

// 1.1. React Hooks
import { useEffect, useState } from "react"

// 1.2. Navegación
import { useNavigate } from "react-router-dom"

// 1.3. Componentes de UI (shadcn/ui)
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// 1.4. Librería de Gráficos (recharts)
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line } from "recharts"

// 1.5. Íconos (lucide-react)
import {
  AlertTriangle,
  FileX,
  FileWarning,
  Clock,
  BarChart3,
  Phone,
  ArrowRightIcon,
} from "lucide-react"

// ========================================
// 🎯 2. DATOS SIMULADOS (TEMPORALES)
// ========================================

const rejectionIndicators = [
  { name: "Facturas", value: 45 },
  { name: "Notas Crédito", value: 38 },
  { name: "Notas Débito", value: 32 },
  { name: "Boletas", value: 28 },
  { name: "Resúmenes", value: 22 },
]

const weeklyRejections = [
  { name: "Semana 1", value: 24 },
  { name: "Semana 2", value: 32 },
  { name: "Semana 3", value: 28 },
  { name: "Semana 4", value: 35 },
]

const certificateClients = [
  { client: "Empresa ABC S.A.C", expiration: "2025-03-10", daysLeft: 150, status: "normal" },
  { client: "Comercial Andina S.R.L.", expiration: "2026-01-20", daysLeft: 470, status: "normal" },
  { client: "Comercial Latin C.M.L.", expiration: "2026-02-10", daysLeft: 170, status: "normal" },
  { client: "TechStart Ltd.", expiration: "2025-01-06", daysLeft: 88, status: "warning" },
  { client: "Soluciones Integrales Perú", expiration: "2024-12-15", daysLeft: 65, status: "warning" },
  { client: "Global Corporation SAC", expiration: "2024-11-10", daysLeft: 30, status: "critical" },
  { client: "Software Rápido S.A.", expiration: "2024-10-25", daysLeft: 15, status: "critical" },
]

// ========================================
// 🧱 3. SUBCOMPONENTES
// ========================================

/**
 * Tarjeta de Indicador Clave (KPI)
 */
function KpiCard({ title, value, icon, color, onClick }: any) {
  return (
    <Card
      onClick={onClick}
      className="shadow-lg border border-gray-200 hover:shadow-xl cursor-pointer transition-all duration-300 hover:border-[#004785]"
    >
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold" style={{ color }}>
          {value}
        </div>
        <p className="text-xs text-gray-500 mt-1">Actualizado recientemente</p>
      </CardContent>
    </Card>
  )
}

// ========================================
// 📘 4. COMPONENTE PRINCIPAL: SOPORTE
// ========================================

export default function Soporte() {
  const [kpi, setKpi] = useState({
    facturas: 25,
    notas: 8,
    resumenes: 12,
    certificados: 3,
  })

  const navigate = useNavigate()

  useEffect(() => {
    console.log("Cargando datos del dashboard de soporte...")
  }, [])

  return (
    <div className="p-6">
      {/* 4.1. Encabezado */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard de Soporte</h1>
      </div>

      {/* 4.2. KPIs Superiores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KpiCard
          title="Facturas Rechazadas"
          value={kpi.facturas}
          icon={<FileX className="text-[#004785]" />}
          color="#004785"
          onClick={() => navigate("/soporte/facturas")}
        />
        <KpiCard
          title="Notas Rechazadas"
          value={kpi.notas}
          icon={<FileWarning className="text-[#004785]" />}
          color="#9FC10B"
          onClick={() => navigate("/soporte/notas")}
        />
        <KpiCard
          title="Resúmenes Pendientes"
          value={kpi.resumenes}
          icon={<Clock className="text-[#004785]" />}
          color="#004785"
          onClick={() => navigate("/soporte/resumenes")}
        />
        <KpiCard
          title="Certificados por Vencer"
          value={kpi.certificados}
          icon={<AlertTriangle className="text-[#004785]" />}
          color="#9FC10B"
          onClick={() => navigate("/soporte/certificados")}
        />
      </div>

      {/* 4.3. Gráficos Principales */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        {/* Gráfico 1: Documentos Rechazados */}
        <Card className="shadow-lg border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800">
              Indicadores de Documentos Rechazados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={rejectionIndicators}>
                  <XAxis dataKey="name" stroke="#666" fontSize={12} />
                  <YAxis stroke="#666" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      borderRadius: "8px",
                      border: "1px solid #ddd",
                    }}
                    formatter={(v: number) => [v, "Rechazos"]}
                  />
                  <Bar dataKey="value" fill="#004785" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Gráfico 2: Tendencia Semanal */}
        <Card className="shadow-lg border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800">
              Tendencia Semanal de Rechazos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyRejections}>
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip
                    formatter={(value: number) => [value, "Rechazos"]}
                    contentStyle={{
                      backgroundColor: "#fff",
                      borderRadius: "8px",
                      border: "1px solid #ddd",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#9FC10B"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 4.4. Tablas y Alertas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tabla: Certificados por vencer */}
        <Card className="shadow-lg border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <AlertTriangle className="text-[#9FC10B] w-5 h-5" />
              Clientes con Certificado Próximo a Vencer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-700 border border-gray-200 rounded-lg">
                <thead className="bg-gray-100 text-gray-700">
                  <tr>
                    <th className="px-4 py-3 font-medium">Cliente</th>
                    <th className="px-4 py-3 font-medium">Fecha de Vencimiento</th>
                    <th className="px-4 py-3 font-medium">Días Restantes</th>
                    <th className="px-4 py-3 font-medium text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {certificateClients.map((c, i) => (
                    <tr key={i} className="border-t hover:bg-gray-50 transition">
                      <td className="px-4 py-3">{c.client}</td>
                      <td className="px-4 py-3">{c.expiration}</td>
                      <td className="px-4 py-3">{c.daysLeft} días</td>
                      <td className="px-4 py-3 text-center">
                        <button className="flex items-center gap-1 text-[#004785] font-medium hover:underline">
                          <Phone size={14} /> Contactar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Alertas Críticas */}
        <Card className="shadow-lg border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <AlertTriangle className="text-[#9FC10B] w-5 h-5" />
              Alertas Críticas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Facturas con errores críticos */}
              <div className="p-4 border rounded-lg hover:bg-gray-50 transition">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <FileX className="text-red-600 w-5 h-5" />
                    <h3 className="font-semibold text-gray-800">Facturas con errores críticos</h3>
                  </div>
                  <span className="text-sm font-medium text-red-700 bg-red-100 px-2 py-1 rounded-full">
                    15 documentos
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Se han detectado <strong>15 documentos</strong> que requieren revisión inmediata.
                </p>
                <button
                  onClick={() => navigate("/soporte/facturas")}
                  className="text-sm font-medium text-[#004785] hover:underline flex items-center gap-1"
                >
                  Revisar ahora
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
              </div>

              {/* Certificados próximos a vencer */}
              <div className="p-4 border rounded-lg hover:bg-gray-50 transition">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Clock className="text-yellow-600 w-5 h-5" />
                    <h3 className="font-semibold text-gray-800">Certificados próximos a vencer</h3>
                  </div>
                  <span className="text-sm font-medium text-yellow-700 bg-yellow-100 px-2 py-1 rounded-full">
                    1 certificado
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  El certificado de <strong>Empresa ABC S.A.</strong> expira en <strong>5 días</strong>.
                </p>
                <button
                  onClick={() => navigate("/soporte/certificados")}
                  className="text-sm font-medium text-[#004785] hover:underline flex items-center gap-1"
                >
                  Contactar cliente
                  <Phone className="w-4 h-4" />
                </button>
              </div>

              {/* Estado general */}
              <div className="p-4 border rounded-lg hover:bg-gray-50 transition">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="text-green-600 w-5 h-5" />
                    <h3 className="font-semibold text-gray-800">Estado general del sistema</h3>
                  </div>
                  <span className="text-sm font-medium text-green-700 bg-green-100 px-2 py-1 rounded-full">
                    Estable
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Todos los módulos operan correctamente. No se detectaron incidencias en las últimas 24 h.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
