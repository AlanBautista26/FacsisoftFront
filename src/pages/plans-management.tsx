import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Edit, Trash2, Shield, DollarSign, Users, ChevronDown, ChevronRight } from "lucide-react"

interface ModuleOption {
  id: string
  name: string
}

interface ModuleStructure {
  id: string
  name: string
  options: ModuleOption[]
}

interface Plan {
  id: number
  name: string
  description: string
  price: number
  currency: string
  maxUsers: number | string
  maxInvoices: string
  selectedModules: { [moduleId: string]: string[] }
  status: "active" | "inactive"
  createdAt: string
}

export default function PlansManagement() {
  const moduleStructure: ModuleStructure[] = [
    {
      id: "almacen",
      name: "Módulo Almacén",
      options: [
        { id: "productos", name: "Productos/Servicios" },
        { id: "categorias", name: "Categorías" },
        { id: "marcas", name: "Marcas" },
        { id: "modelos", name: "Modelos" },
        { id: "fabricantes", name: "Fabricantes" },
        { id: "unidades", name: "Unidades de medida" },
        { id: "etiquetas", name: "Imprimir etiquetas" },
        { id: "almacenes", name: "Almacenes" },
        { id: "guias_salida", name: "Guías de salida" },
        { id: "guias_entrada", name: "Guías de entrada" },
        { id: "guia_remision", name: "Guía de Remisión Electrónica" },
        { id: "reporte_movimientos", name: "Reporte de movimientos" },
      ],
    },
    {
      id: "ventas",
      name: "Módulo Ventas",
      options: [
        { id: "ventas", name: "Ventas" },
        { id: "notas_credito", name: "Notas de Crédito" },
        { id: "clientes", name: "Clientes" },
        { id: "tipos_cliente", name: "Tipos de cliente" },
        { id: "vendedores", name: "Vendedores" },
        { id: "informe_accesos", name: "Informe de accesos" },
        { id: "tarjetas_tienda", name: "Tarjetas de tienda" },
      ],
    },
    {
      id: "compras",
      name: "Módulo Compras",
      options: [
        { id: "compras", name: "Compras" },
        { id: "proveedores", name: "Proveedores" },
        { id: "gastos", name: "Gastos" },
      ],
    },
    {
      id: "facturacion",
      name: "Módulo Facturación Electrónica",
      options: [{ id: "generacion_resumenes", name: "Generación de Resúmenes" }],
    },
    {
      id: "seguridad",
      name: "Módulo Seguridad",
      options: [{ id: "usuarios", name: "Usuarios" }],
    },
    {
      id: "reportes",
      name: "Módulo Reportes",
      options: [
        { id: "ventas_diarias", name: "Ventas diarias" },
        { id: "ventas_mensuales", name: "Ventas mensuales" },
        { id: "informe_ventas", name: "Informe de ventas" },
        { id: "informe_pagos", name: "Informe de pagos" },
        { id: "productos_mayor_salida", name: "Productos con mayor salida" },
        { id: "informe_productos", name: "Informe de productos" },
      ],
    },
    {
      id: "general",
      name: "Módulo General",
      options: [
        { id: "configuraciones", name: "Configuraciones" },
        { id: "sucursales", name: "Sucursales" },
        { id: "tipos_documento", name: "Tipos de documento" },
        { id: "series_documentos", name: "Series de documentos" },
        { id: "formas_pago", name: "Formas de pago" },
        { id: "tipos_pago", name: "Tipos de pago" },
        { id: "tipos_movimiento", name: "Tipos de movimiento" },
        { id: "soporte_ticket", name: "Vía Ticket" },
        { id: "soporte_chat", name: "Vía Chat" },
        { id: "soporte_telefonica", name: "Vía Telefónica" },
      ],
    },
  ]

  const [plans, setPlans] = useState<Plan[]>([])

  useEffect(() => {
    const savedPlans = localStorage.getItem("facsisoft-plans")
    if (savedPlans) {
      try {
        setPlans(JSON.parse(savedPlans))
      } catch (error) {
        console.error("Error al cargar planes desde localStorage:", error)
        // Si hay error, usar planes por defecto
        setPlans(getDefaultPlans())
      }
    } else {
      // Si no hay datos guardados, usar planes por defecto
      setPlans(getDefaultPlans())
    }
  }, [])

  useEffect(() => {
    if (plans.length > 0) {
      localStorage.setItem("facsisoft-plans", JSON.stringify(plans))
    }
  }, [plans])

  const getDefaultPlans = (): Plan[] => [
    {
      id: 1,
      name: "Plan Básico",
      description: "Plan ideal para pequeñas empresas",
      price: 35.0,
      currency: "PEN",
      maxUsers: 1,
      maxInvoices: "Ilimitados",
      selectedModules: {
        almacen: ["productos", "categorias", "marcas", "modelos", "fabricantes", "unidades", "reporte_movimientos"],
        ventas: ["ventas", "clientes", "tipos_cliente"],
        compras: ["compras", "proveedores"],
        facturacion: ["generacion_resumenes"],
        reportes: ["ventas_diarias", "ventas_mensuales", "informe_ventas"],
        general: [
          "configuraciones",
          "tipos_documento",
          "series_documentos",
          "formas_pago",
          "tipos_pago",
          "tipos_movimiento",
          "soporte_ticket",
        ],
      },
      status: "active",
      createdAt: "2024-01-10",
    },
    {
      id: 2,
      name: "Plan Profesional",
      description: "Para empresas en crecimiento",
      price: 70.0,
      currency: "PEN",
      maxUsers: 3,
      maxInvoices: "Ilimitados",
      selectedModules: {
        almacen: [
          "productos",
          "categorias",
          "marcas",
          "modelos",
          "fabricantes",
          "etiquetas",
          "almacenes",
          "guias_salida",
          "guias_entrada",
          "reporte_movimientos",
        ],
        ventas: ["ventas", "notas_credito", "clientes", "tipos_cliente", "tarjetas_tienda"],
        compras: ["compras", "proveedores", "gastos"],
        facturacion: ["generacion_resumenes"],
        seguridad: ["usuarios"],
        reportes: [
          "ventas_diarias",
          "ventas_mensuales",
          "informe_ventas",
          "informe_pagos",
          "productos_mayor_salida",
          "informe_productos",
        ],
        general: [
          "configuraciones",
          "tipos_documento",
          "series_documentos",
          "formas_pago",
          "tipos_pago",
          "tipos_movimiento",
          "soporte_ticket",
          "soporte_chat",
        ],
      },
      status: "active",
      createdAt: "2024-01-10",
    },
    {
      id: 3,
      name: "Plan Enterprise",
      description: "Solución completa para grandes empresas",
      price: 100.0,
      currency: "PEN",
      maxUsers: "Ilimitados",
      maxInvoices: "Ilimitados",
      selectedModules: {
        almacen: [
          "productos",
          "categorias",
          "marcas",
          "modelos",
          "fabricantes",
          "unidades",
          "etiquetas",
          "almacenes",
          "guias_salida",
          "guias_entrada",
          "guia_remision",
          "reporte_movimientos",
        ],
        ventas: ["ventas", "notas_credito", "clientes", "tipos_cliente", "vendedores", "tarjetas_tienda"],
        compras: ["compras", "proveedores", "gastos"],
        facturacion: ["generacion_resumenes"],
        seguridad: ["usuarios"],
        reportes: [
          "ventas_diarias",
          "ventas_mensuales",
          "informe_ventas",
          "informe_pagos",
          "productos_mayor_salida",
          "informe_productos",
        ],
        general: [
          "configuraciones",
          "sucursales",
          "tipos_documento",
          "series_documentos",
          "formas_pago",
          "tipos_pago",
          "tipos_movimiento",
          "soporte_ticket",
          "soporte_chat",
          "soporte_telefonica",
        ],
      },
      status: "active",
      createdAt: "2024-01-10",
    },
  ]

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null)
  const [expandedModules, setExpandedModules] = useState<{ [key: string]: boolean }>({})
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    currency: "PEN",
    maxUsers: "" as string | number,
    maxInvoices: "Ilimitados",
    selectedModules: {} as { [moduleId: string]: string[] },
    status: "active" as "active" | "inactive",
  })

  const handleEdit = (plan: Plan) => {
    setEditingPlan(plan)
    setFormData({
      name: plan.name,
      description: plan.description,
      price: plan.price,
      currency: plan.currency,
      maxUsers: plan.maxUsers,
      maxInvoices: plan.maxInvoices,
      selectedModules: plan.selectedModules,
      status: plan.status,
    })
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    if (editingPlan) {
      setPlans(plans.map((p) => (p.id === editingPlan.id ? { ...p, ...formData } : p)))
    } else {
      const newPlan: Plan = {
        id: Math.max(...plans.map((p) => p.id)) + 1,
        ...formData,
        createdAt: new Date().toISOString().split("T")[0],
      }
      setPlans([...plans, newPlan])
    }
    setIsDialogOpen(false)
    setEditingPlan(null)
    setFormData({
      name: "",
      description: "",
      price: 0,
      currency: "PEN",
      maxUsers: "",
      maxInvoices: "Ilimitados",
      selectedModules: {},
      status: "active",
    })
  }

  const handleDelete = (id: number) => {
    setPlans(plans.filter((p) => p.id !== id))
  }

  const toggleModuleExpansion = (moduleId: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }))
  }

  const toggleModule = (moduleId: string) => {
    const module = moduleStructure.find((m) => m.id === moduleId)
    if (!module) return

    const currentSelections = formData.selectedModules[moduleId] || []
    const allOptionIds = module.options.map((opt) => opt.id)

    if (currentSelections.length === allOptionIds.length) {
      // Si todas están seleccionadas, deseleccionar todas
      const newSelections = { ...formData.selectedModules }
      delete newSelections[moduleId]
      setFormData((prev) => ({ ...prev, selectedModules: newSelections }))
    } else {
      // Si no todas están seleccionadas, seleccionar todas
      setFormData((prev) => ({
        ...prev,
        selectedModules: {
          ...prev.selectedModules,
          [moduleId]: allOptionIds,
        },
      }))
    }
  }

  const toggleOption = (moduleId: string, optionId: string) => {
    const currentSelections = formData.selectedModules[moduleId] || []

    if (currentSelections.includes(optionId)) {
      // Deseleccionar opción
      const newSelections = currentSelections.filter((id) => id !== optionId)
      if (newSelections.length === 0) {
        const newModules = { ...formData.selectedModules }
        delete newModules[moduleId]
        setFormData((prev) => ({ ...prev, selectedModules: newModules }))
      } else {
        setFormData((prev) => ({
          ...prev,
          selectedModules: {
            ...prev.selectedModules,
            [moduleId]: newSelections,
          },
        }))
      }
    } else {
      // Seleccionar opción
      setFormData((prev) => ({
        ...prev,
        selectedModules: {
          ...prev.selectedModules,
          [moduleId]: [...currentSelections, optionId],
        },
      }))
    }
  }

  const isModuleFullySelected = (moduleId: string) => {
    const module = moduleStructure.find((m) => m.id === moduleId)
    if (!module) return false
    const currentSelections = formData.selectedModules[moduleId] || []
    return currentSelections.length === module.options.length
  }

  const isModulePartiallySelected = (moduleId: string) => {
    const currentSelections = formData.selectedModules[moduleId] || []
    return currentSelections.length > 0 && !isModuleFullySelected(moduleId)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Gestión de Planes</h2>
          <p className="text-muted-foreground">Administra los planes de suscripción y acceso a módulos</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditingPlan(null)
                setFormData({
                  name: "",
                  description: "",
                  price: 0,
                  currency: "PEN",
                  maxUsers: "",
                  maxInvoices: "Ilimitados",
                  selectedModules: {},
                  status: "active",
                })
                setExpandedModules({})
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Nuevo Plan
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingPlan ? "Editar Plan" : "Crear Nuevo Plan"}</DialogTitle>
              <DialogDescription>
                {editingPlan
                  ? "Modifica los datos del plan seleccionado"
                  : "Completa la información para crear un nuevo plan"}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre del Plan</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Ej: Plan Profesional"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Precio (S/)</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData((prev) => ({ ...prev, price: Number.parseFloat(e.target.value) }))}
                    placeholder="35.00"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe el plan y sus beneficios"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="maxUsers">Cantidad de Usuarios</Label>
                  <Input
                    id="maxUsers"
                    value={formData.maxUsers}
                    onChange={(e) => setFormData((prev) => ({ ...prev, maxUsers: e.target.value }))}
                    placeholder="Ej: 1, 3, Ilimitados"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxInvoices">Cantidad de Comprobantes</Label>
                  <Input
                    id="maxInvoices"
                    value={formData.maxInvoices}
                    onChange={(e) => setFormData((prev) => ({ ...prev, maxInvoices: e.target.value }))}
                    placeholder="Ilimitados"
                  />
                </div>
                <div className="flex items-center space-x-2 pt-8">
                  <Switch
                    id="status"
                    checked={formData.status === "active"}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({ ...prev, status: checked ? "active" : "inactive" }))
                    }
                  />
                  <Label htmlFor="status">Plan Activo</Label>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-base font-semibold">Módulos y Opciones Incluidas</Label>
                <div className="border rounded-md p-4 max-h-96 overflow-y-auto bg-gray-50">
                  {moduleStructure.map((module) => {
                    const isExpanded = expandedModules[module.id]
                    const isFullySelected = isModuleFullySelected(module.id)
                    const isPartiallySelected = isModulePartiallySelected(module.id)
                    const selectedOptions = formData.selectedModules[module.id] || []

                    return (
                      <div key={module.id} className="mb-3">
                        <div className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded">
                          <button
                            type="button"
                            onClick={() => toggleModuleExpansion(module.id)}
                            className="p-1 hover:bg-gray-200 rounded"
                          >
                            {isExpanded ? (
                              <ChevronDown className="h-4 w-4 text-gray-600" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-gray-600" />
                            )}
                          </button>
                          <input
                            type="checkbox"
                            id={`module-${module.id}`}
                            checked={isFullySelected}
                            ref={(input) => {
                              if (input) {
                                input.indeterminate = isPartiallySelected
                              }
                            }}
                            onChange={() => toggleModule(module.id)}
                            className="rounded border-gray-300 h-4 w-4"
                          />
                          <Label
                            htmlFor={`module-${module.id}`}
                            className="font-semibold text-sm cursor-pointer flex-1"
                          >
                            {module.name}
                          </Label>
                          <span className="text-xs text-gray-500">
                            {selectedOptions.length}/{module.options.length}
                          </span>
                        </div>

                        {isExpanded && (
                          <div className="ml-10 mt-1 space-y-1">
                            {module.options.map((option) => (
                              <div
                                key={option.id}
                                className="flex items-center space-x-2 p-1.5 hover:bg-gray-100 rounded"
                              >
                                <input
                                  type="checkbox"
                                  id={`option-${module.id}-${option.id}`}
                                  checked={selectedOptions.includes(option.id)}
                                  onChange={() => toggleOption(module.id, option.id)}
                                  className="rounded border-gray-300 h-3.5 w-3.5"
                                />
                                <Label
                                  htmlFor={`option-${module.id}-${option.id}`}
                                  className="text-sm cursor-pointer text-gray-700"
                                >
                                  {option.name}
                                </Label>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                CANCELAR
              </Button>
              <Button onClick={handleSave}>ACEPTAR</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Planes Disponibles</CardTitle>
          <CardDescription>Lista compacta de todos los planes de suscripción</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {plans.map((plan) => {
              const totalModules = Object.keys(plan.selectedModules).length
              const totalOptions = Object.values(plan.selectedModules).reduce((acc, opts) => acc + opts.length, 0)

              return (
                <div key={plan.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-blue-600" />
                        <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                        <Badge
                          variant={plan.status === "active" ? "default" : "secondary"}
                          className={plan.status === "active" ? "bg-green-100 text-green-800" : ""}
                        >
                          {plan.status === "active" ? "Activo" : "Inactivo"}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{plan.description}</p>
                    </div>

                    <div className="text-center min-w-[120px]">
                      <div className="flex items-center justify-center gap-1">
                        <DollarSign className="h-4 w-4 text-gray-500" />
                        <span className="font-bold text-lg text-blue-600">S/ {plan.price.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-center gap-1 mt-1">
                        <Users className="h-3 w-3 text-gray-400" />
                        <span className="text-xs text-gray-600">
                          {plan.maxUsers === "Ilimitados" ? "Ilimitados" : `${plan.maxUsers} usuarios`}
                        </span>
                      </div>
                    </div>

                    <div className="min-w-[200px]">
                      <div className="text-xs text-gray-500 mb-1">Módulos y opciones:</div>
                      <div className="text-sm font-medium text-gray-700">
                        {totalModules} módulos • {totalOptions} opciones
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <Button variant="outline" size="sm" onClick={() => handleEdit(plan)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(plan.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}