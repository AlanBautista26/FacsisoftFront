import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { AppLayout } from "./components/AppLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/systems";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";
import PlansManagement from "./pages/plans-management";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            
            {/* Protected Routes with Layout */}
            <Route path="/systems" element={
              <ProtectedRoute>
                <AppLayout>
                  <Dashboard />
                </AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/users" element={
              <ProtectedRoute>
                <AppLayout>
                  <div className="space-y-6">
                    <h1 className="text-3xl font-bold">Usuarios</h1>
                    <p className="text-muted-foreground">Gestiona los usuarios del sistema</p>
                    <div className="h-96 bg-muted/20 rounded-lg flex items-center justify-center">
                      <p className="text-muted-foreground">Página en construcción</p>
                    </div>
                  </div>
                </AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/products" element={
              <ProtectedRoute>
                <AppLayout>
                  <div className="space-y-6">
                    <h1 className="text-3xl font-bold">Productos</h1>
                    <p className="text-muted-foreground">Gestiona el catálogo de productos</p>
                    <div className="h-96 bg-muted/20 rounded-lg flex items-center justify-center">
                      <p className="text-muted-foreground">Página en construcción</p>
                    </div>
                  </div>
                </AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/orders" element={
              <ProtectedRoute>
                <AppLayout>
                  <div className="space-y-6">
                    <h1 className="text-3xl font-bold">Pedidos</h1>
                    <p className="text-muted-foreground">Gestiona los pedidos de los clientes</p>
                    <div className="h-96 bg-muted/20 rounded-lg flex items-center justify-center">
                      <p className="text-muted-foreground">Página en construcción</p>
                    </div>
                  </div>
                </AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/sales" element={
              <ProtectedRoute>
                <AppLayout>
                  <div className="space-y-6">
                    <h1 className="text-3xl font-bold">Ventas</h1>
                    <p className="text-muted-foreground">Reportes y análisis de ventas</p>
                    <div className="h-96 bg-muted/20 rounded-lg flex items-center justify-center">
                      <p className="text-muted-foreground">Página en construcción</p>
                    </div>
                  </div>
                </AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/reports" element={
              <ProtectedRoute>
                <AppLayout>
                  <div className="space-y-6">
                    <h1 className="text-3xl font-bold">Reportes</h1>
                    <p className="text-muted-foreground">Reportes y estadísticas del negocio</p>
                    <div className="h-96 bg-muted/20 rounded-lg flex items-center justify-center">
                      <p className="text-muted-foreground">Página en construcción</p>
                    </div>
                  </div>
                </AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/documents" element={
              <ProtectedRoute>
                <AppLayout>
                  <div className="space-y-6">
                    <h1 className="text-3xl font-bold">Documentos</h1>
                    <p className="text-muted-foreground">Gestiona facturas, boletas y documentos</p>
                    <div className="h-96 bg-muted/20 rounded-lg flex items-center justify-center">
                      <p className="text-muted-foreground">Página en construcción</p>
                    </div>
                  </div>
                </AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/settings" element={
              <ProtectedRoute>
                <AppLayout>
                  <div className="space-y-6">
                    <h1 className="text-3xl font-bold">Configuración</h1>
                    <p className="text-muted-foreground">Configuración general del sistema</p>
                    <div className="h-96 bg-muted/20 rounded-lg flex items-center justify-center">
                      <p className="text-muted-foreground">Página en construcción</p>
                    </div>
                  </div>
                </AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/plans-management" element={
              <ProtectedRoute>
                <AppLayout>
                  <PlansManagement />
                </AppLayout>
              </ProtectedRoute>
            } />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
