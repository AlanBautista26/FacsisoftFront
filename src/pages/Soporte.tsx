"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
} from "recharts";
import {
  AlertTriangle,
  FileX,
  FileWarning,
  Clock,
  BarChart3,
  Phone,
  ArrowRightIcon,
} from "lucide-react";

// ========================================
// 🎯 DATOS SIMULADOS
// ========================================
const rejectionIndicators = [
  { name: "Facturas", value: 45 },
  { name: "Notas Crédito", value: 38 },
  { name: "Notas Débito", value: 32 },
  { name: "Boletas", value: 28 },
  { name: "Resúmenes", value: 22 },
];

const weeklyRejections = [
  { name: "Semana 1", value: 24 },
  { name: "Semana 2", value: 32 },
  { name: "Semana 3", value: 28 },
  { name: "Semana 4", value: 35 },
];

const certificateClients = [
  {
    client: "Empresa ABC S.A.C",
    expiration: "2025-03-10",
    daysLeft: 150,
    status: "normal",
  },
  {
    client: "Comercial Andina S.R.L.",
    expiration: "2026-01-20",
    daysLeft: 470,
    status: "normal",
  },
  {
    client: "Comercial Latin C.M.L.",
    expiration: "2026-02-10",
    daysLeft: 170,
    status: "normal",
  },
  {
    client: "TechStart Ltd.",
    expiration: "2025-01-06",
    daysLeft: 88,
    status: "warning",
  },
  {
    client: "Soluciones Integrales Perú",
    expiration: "2024-12-15",
    daysLeft: 65,
    status: "warning",
  },
  {
    client: "Global Corporation SAC",
    expiration: "2024-11-10",
    daysLeft: 30,
    status: "critical",
  },
  {
    client: "Software Rápido S.A.",
    expiration: "2024-10-25",
    daysLeft: 15,
    status: "critical",
  },
];

// ========================================
// 🟢 COMPONENTE PRINCIPAL: SOPORTE
// ========================================
export default function Soporte() {
  const [kpi, setKpi] = useState({
    facturas: 25,
    notas: 8,
    resumenes: 12,
    certificados: 3,
  });

  const navigate = useNavigate();

  useEffect(() => {
    console.log("Cargando datos del dashboard de soporte...");
  }, []);

  return (
    <div className="p-6">
      {/* Encabezado */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Dashboard de Soporte
        </h1>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Facturas Rechazadas */}
        <Card
          onClick={() => navigate("/soporte/facturas")}
          className="shadow-lg border border-gray-200 cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-[#004785]"
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Facturas Rechazadas
            </CardTitle>
            <FileX className="text-[#004785]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#004785]">
              {kpi.facturas}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Actualizado recientemente
            </p>
          </CardContent>
        </Card>

        {/* Notas Rechazadas */}
        <Card
          onClick={() => navigate("/soporte/notas")}
          className="shadow-lg border border-gray-200 cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-[#9FC10B]"
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Notas Rechazadas
            </CardTitle>
            <FileWarning className="text-[#9FC10B]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#9FC10B]">{kpi.notas}</div>
            <p className="text-xs text-gray-500 mt-1">
              Actualizado recientemente
            </p>
          </CardContent>
        </Card>

        {/* Resúmenes Pendientes */}
        <Card
          onClick={() => navigate("/soporte/resumenes")}
          className="shadow-lg border border-gray-200 cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-[#3B82F6]"
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Resúmenes Pendientes
            </CardTitle>
            <Clock className="text-[#3B82F6]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#3B82F6]">
              {kpi.resumenes}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Actualizado recientemente
            </p>
          </CardContent>
        </Card>

        {/* Certificados por Vencer */}
        <Card
          onClick={() => navigate("/soporte/certificados")}
          className="shadow-lg border border-gray-200 cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-[#F97316]"
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Certificados por Vencer
            </CardTitle>
            <AlertTriangle className="text-[#F97316]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#F97316]">
              {kpi.certificados}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Actualizado recientemente
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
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
                    dot={{ r: 5, fill: "#9FC10B" }}
                    activeDot={{ r: 7, fill: "#9FC10B" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tablas y alertas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tabla: Certificados */}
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
                    <th className="px-4 py-3 font-medium">
                      Fecha de Vencimiento
                    </th>
                    <th className="px-4 py-3 font-medium">Días Restantes</th>
                    <th className="px-4 py-3 font-medium text-center">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {certificateClients.map((c, i) => (
                    <tr
                      key={i}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-3">{c.client}</td>
                      <td className="px-4 py-3">{c.expiration}</td>
                      <td className="px-4 py-3">{c.daysLeft} días</td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => navigate("/soporte/certificados")}
                          className="flex items-center gap-1 text-[#004785] font-medium hover:underline"
                        >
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
              {/* Facturas críticas */}
              <div className="p-4 border rounded-lg hover:bg-gray-50 transition">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <FileX className="text-red-600 w-5 h-5" />
                    <h3 className="font-semibold text-gray-800">
                      Facturas con errores críticos
                    </h3>
                  </div>
                  <span className="text-sm font-medium text-red-700 bg-red-100 px-2 py-1 rounded-full">
                    15 documentos
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Se han detectado <strong>15 documentos</strong> que requieren
                  revisión inmediata.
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
                    <h3 className="font-semibold text-gray-800">
                      Certificados próximos a vencer
                    </h3>
                  </div>
                  <span className="text-sm font-medium text-yellow-700 bg-yellow-100 px-2 py-1 rounded-full">
                    1 certificado
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  El certificado de <strong>Empresa ABC S.A.</strong> expira en{" "}
                  <strong>5 días</strong>.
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
                    <h3 className="font-semibold text-gray-800">
                      Estado general del sistema
                    </h3>
                  </div>
                  <span className="text-sm font-medium text-green-700 bg-green-100 px-2 py-1 rounded-full">
                    Estable
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Todos los módulos operan correctamente. No se detectaron
                  incidencias en las últimas 24 h.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
