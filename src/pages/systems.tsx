import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useMemo, useState } from 'react';
import { useEmpresas } from '@/hooks/useEmpresas';
import EmpresasTable from '@/components/EmpresasTable';

const Dashboard = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const { data, loading, error } = useEmpresas();

  const filtered = useMemo(() => {
    if (!searchTerm) return data;
    const q = searchTerm.toLowerCase();
    return data.filter((r) =>
      (r.razon_social?.toLowerCase() ?? '').includes(q) ||
      (r.documento ?? '').includes(searchTerm) ||
      (r.sub_dominio?.toLowerCase() ?? '').includes(q)
    );
  }, [data, searchTerm]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-primary">Sistemas</h1>
          <p className="text-muted-foreground mt-1">
            Gestiona las empresas registradas en ACTEC PERU
          </p>
        </div>
        <Button className="flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Nueva Empresa</span>
        </Button>
      </div>
        <Card>
          <CardHeader>
            <CardTitle>Gestión de Empresas</CardTitle>
            <div className="flex items-center space-x-2 mt-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Buscar por RUC, razón social o subdominio..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading && (
              <div className="text-sm text-muted-foreground">Cargando empresas...</div>
            )}
            {error && (
              <div className="text-sm text-red-600">{error}</div>
            )}
            {!loading && !error && (
              <EmpresasTable rows={filtered} />
            )}
          </CardContent>
        </Card>
    </div>
  );
};

export default Dashboard;