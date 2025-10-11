"use client"
import { useEffect, useState } from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  FileText,
  DollarSign,
  Calendar,
} from "lucide-react"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LabelList,
  LineChart,
  Line,
} from "recharts"

const documentData = [
  { type: "Facturas", value: 650, color: "#5CC3A4", percentage: 52.2 },
  { type: "Boletas", value: 425, color: "#A9D786", percentage: 34.1 },
  { type: "Notas de Crédito", value: 120, color: "#708EA9", percentage: 9.6 },
  { type: "Notas de Débito", value: 50, color: "#B9CC67", percentage: 4.0 },
]

const topClientsByDocuments = [
  { cliente: "Corporación ABC S.A.C.", cantidad: 245 },
  { cliente: "Inversiones XYZ Ltda.", cantidad: 198 },
  { cliente: "Comercial DEF E.I.R.L.", cantidad: 156 },
  { cliente: "Servicios GHI S.A.", cantidad: 134 },
  { cliente: "Distribuidora JKL", cantidad: 98 },
  { cliente: "Empresa MNO S.R.L.", cantidad: 87 },
  { cliente: "Consultora PQR", cantidad: 76 },
  { cliente: "Industrias STU", cantidad: 65 },
  { cliente: "Logística VWX", cantidad: 54 },
  { cliente: "Tecnología YZ", cantidad: 43 },
]

const topClientsByBilling = [
  { cliente: "Corporación ABC S.A.C.", total: 45250 },
  { cliente: "Servicios GHI S.A.", total: 28750 },
  { cliente: "Inversiones XYZ Ltda.", total: 18900 },
  { cliente: "Industrias STU", total: 12400 },
  { cliente: "Comercial DEF E.I.R.L.", total: 8650 },
  { cliente: "Distribuidora JKL", total: 4320 },
  { cliente: "Empresa MNO S.R.L.", total: 3180 },
  { cliente: "Consultora PQR", total: 2100 },
  { cliente: "Industrias STU", total: 980 },
  { cliente: "Tecnología YZ", total: 470 },
]

const documentsChartData = topClientsByDocuments.slice(0, 10).map((client) => ({
  name: client.cliente.split(" ")[0],
  value: client.cantidad,
  fullName: client.cliente,
}))

const billingChartData = topClientsByBilling.slice(0, 10).map((client) => ({
  name: client.cliente.split(" ")[0],
  value: client.total,
  fullName: client.cliente,
}))

const additionalMetrics = {
  newClients: 15,
  averageBilling: 2847,
  certificateAlerts: 3,
}

// 📊 Evolución temporal por meses
const monthlyEvolutionData = [
  { month: "Ene", documents: 180, billing: 18500 },
  { month: "Feb", documents: 220, billing: 22100 },
  { month: "Mar", documents: 260, billing: 24700 },
  { month: "Abr", documents: 310, billing: 28200 },
  { month: "May", documents: 340, billing: 30100 },
  { month: "Jun", documents: 295, billing: 27800 },
  { month: "Jul", documents: 365, billing: 33600 },
  { month: "Ago", documents: 380, billing: 35500 },
  { month: "Sep", documents: 350, billing: 33300 },
  { month: "Oct", documents: 400, billing: 36200 },
  { month: "Nov", documents: 370, billing: 34100 },
  { month: "Dic", documents: 420, billing: 38200 },
]

const DocumentsTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-300 rounded-lg shadow-lg">
        <p className="text-sm font-medium text-gray-800">{payload[0].payload.fullName}</p>
        <p className="text-sm text-gray-600">
          Documentos:{" "}
          <span className="font-bold text-[#004785]">{payload[0].value}</span>
        </p>
      </div>
    )
  }
  return null
}

const BillingTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-300 rounded-lg shadow-lg">
        <p className="text-sm font-medium text-gray-800">{payload[0].payload.fullName}</p>
        <p className="text-sm text-gray-600">
          Facturación:{" "}
          <span className="font-bold text-[#9FC10B]">
            S/ {payload[0].value.toLocaleString()}
          </span>
        </p>
      </div>
    )
  }
  return null
}

export default function Gerencia() {
  // Base URL de la API (definida en .env como VITE_API_URL). Si no existe, usa cadena vacía
  const API_BASE = import.meta.env.VITE_API_URL || ""

  // Estados para las métricas (inicializados con los valores hardcodeados como fallback)
  const [totalDocuments, setTotalDocuments] = useState<number>(1245)
  const [totalBilling, setTotalBilling] = useState<number>(125000)
  const [documentDataState, setDocumentDataState] = useState(documentData)
  const [documentsChartDataState, setDocumentsChartDataState] = useState(documentsChartData)
  const [billingChartDataState, setBillingChartDataState] = useState(billingChartData)
  const [monthlyEvolutionDataState, setMonthlyEvolutionDataState] = useState(monthlyEvolutionData)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        // Suponemos un endpoint: `${API_BASE}/dashboard/gerencia` que devuelve un JSON con la forma:
        // { totalDocuments, totalBilling, documentDistribution, topClientsByDocuments, topClientsByBilling, monthlyEvolution }
        const res = await fetch(`${API_BASE}/dashboard/gerencia`)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()

        if (data.totalDocuments != null) setTotalDocuments(data.totalDocuments)
        if (data.totalBilling != null) setTotalBilling(data.totalBilling)
        if (Array.isArray(data.documentDistribution)) setDocumentDataState(data.documentDistribution)

        if (Array.isArray(data.topClientsByDocuments)) {
          // Convertir a la forma esperada por el gráfico
          const docs = data.topClientsByDocuments.slice(0, 10).map((c: any) => ({
            name: String(c.cliente || c.name || "").split(" ")[0],
            value: Number(c.cantidad ?? c.value ?? 0),
            fullName: c.cliente ?? c.name ?? "",
          }))
          setDocumentsChartDataState(docs)
        }

        if (Array.isArray(data.topClientsByBilling)) {
          const bill = data.topClientsByBilling.slice(0, 10).map((c: any) => ({
            name: String(c.cliente || c.name || "").split(" ")[0],
            value: Number(c.total ?? c.value ?? 0),
            fullName: c.cliente ?? c.name ?? "",
          }))
          setBillingChartDataState(bill)
        }

        if (Array.isArray(data.monthlyEvolution)) setMonthlyEvolutionDataState(data.monthlyEvolution)
      } catch (err: any) {
        console.error("Error fetching dashboard data:", err)
        setError(err.message || "Error al obtener datos de la API")
      } finally {
        setLoading(false)
      }
    }

    // Ejecutar la carga
    fetchData()
  }, [])

  return (
    <div className="min-h-screen p-6 bg-white">
      {/* Encabezado */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard de Gerencia</h1>
      </div>

      {/* Bloque superior */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="shadow-lg border border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total de documentos generados
            </CardTitle>
            <FileText className="h-5 w-5 text-[#004785]" />
          </CardHeader>
          
          <CardContent>
            <div className="text-3xl font-bold text-[#004785]">{totalDocuments.toLocaleString()}</div>
            <br />
            <p className="text-xs text-gray-500">Facturas, boletas y notas de crédito/débito</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total facturado por mes
            </CardTitle>
            <DollarSign className="h-5 w-5 text-[#9FC10B]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#9FC10B]">S/ {totalBilling.toLocaleString()}</div>
            <br />
            <p className="text-xs text-gray-500">Facturación de los clientes</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border border-gray-200">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Distribución de documentos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="w-24 h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={documentDataState} cx="50%" cy="50%" innerRadius={20} outerRadius={40} dataKey="value">
                      {documentDataState.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 ml-4 space-y-1">
                {documentDataState.map((item, index) => (
                  <div key={index} className="flex items-center text-xs">
                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                    <span className="text-gray-600">{item.type}: {item.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mensaje de loading / error */}
      {loading && (
        <div className="mb-4 text-sm text-gray-600">Cargando datos del dashboard...</div>
      )}
      {error && (
        <div className="mb-4 text-sm text-red-600">Error: {error}</div>
      )}

      {/* Top 10 clientes */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        <Card className="shadow-lg border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800">
              Top 10 clientes por documentos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={documentsChartDataState}>
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} fontSize={12} stroke="#666" />
                  <YAxis fontSize={12} stroke="#666" />
                  <Tooltip content={<DocumentsTooltip />} />
                  <Bar dataKey="value" fill="#004785" radius={[4, 4, 0, 0]}>
                    <LabelList dataKey="value" position="top" fontSize={11} fill="#004785" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800">
              Top 10 clientes por facturación
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={billingChartDataState}>
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} fontSize={12} stroke="#666" />
                  <YAxis fontSize={12} stroke="#666" />
                  <Tooltip content={<BillingTooltip />} />
                  <Bar dataKey="value" fill="#9FC10B" radius={[4, 4, 0, 0]}>
                    <LabelList dataKey="value" position="top" fontSize={11} fill="#9FC10B" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Evolución temporal mensual */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800">
              Evolución mensual - Documentos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyEvolutionDataState}>
                  <XAxis dataKey="month" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip formatter={(value: number) => [value, "Documentos"]} />
                  <Line type="monotone" dataKey="documents" stroke="#004785" strokeWidth={3} dot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800">
              Evolución mensual - Facturación
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyEvolutionDataState}>
                  <XAxis dataKey="month" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip formatter={(value: number) => [`S/ ${value.toLocaleString()}`, "Facturación"]} />
                  <Line type="monotone" dataKey="billing" stroke="#9FC10B" strokeWidth={3} dot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
