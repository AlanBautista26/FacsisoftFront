import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Edit, Trash2 } from 'lucide-react';
import type { EmpresaItem } from '@/hooks/useEmpresas';

interface Props {
  rows: EmpresaItem[];
}

function statusBadge(estado: string) {
  const label = (estado || '').toUpperCase();
  if (label === 'ACTIVO') return <Badge className="bg-success text-success-foreground">Activo</Badge>;
  if (label === 'SUSPENDIDO') return <Badge className="bg-warning text-warning-foreground">Suspendido</Badge>;
  if (label === 'ANULADO') return <Badge variant="secondary">Anulado</Badge>;
  return <Badge variant="secondary">{estado}</Badge>;
}

export default function EmpresasTable({ rows }: Props) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Documento</TableHead>
            <TableHead>Razón Social</TableHead>
            <TableHead>Dirección</TableHead>
            <TableHead>Sub-dominio</TableHead>
            <TableHead>Afiliación</TableHead>
            <TableHead>Suspensión</TableHead>
            <TableHead>Cancelación</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.id_empresa}>
              <TableCell className="font-mono">{r.documento ?? '-'}</TableCell>
              <TableCell className="font-medium">{r.razon_social}</TableCell>
              <TableCell className="max-w-xs truncate">{r.direccion ?? '-'}</TableCell>
              <TableCell>
                {r.sub_dominio ? (
                  <code className="px-2 py-1 bg-muted rounded text-sm">{r.sub_dominio}.facsisoft.com</code>
                ) : (
                  '-'
                )}
              </TableCell>
              <TableCell>{r.fec_afiliacion ? new Date(r.fec_afiliacion).toLocaleDateString('es-PE') : '-'}</TableCell>
              <TableCell>{r.fec_suspencion ? new Date(r.fec_suspencion).toLocaleDateString('es-PE') : '-'}</TableCell>
              <TableCell>{r.fec_cancelacion ? new Date(r.fec_cancelacion).toLocaleDateString('es-PE') : '-'}</TableCell>
              <TableCell>{statusBadge(r.estado)}</TableCell>
              <TableCell>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm"><Edit className="h-4 w-4" /></Button>
                  <Button variant="outline" size="sm"><Trash2 className="h-4 w-4" /></Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {rows.length === 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No se encontraron empresas.</p>
        </div>
      )}
    </div>
  );
}
