import { useEffect, useState } from 'react';

export interface EmpresaItem {
  id_empresa: number;
  razon_social: string;
  documento: string | null;
  direccion: string | null;
  sub_dominio: string | null;
  fec_afiliacion: string | null;
  fec_suspencion: string | null;
  fec_cancelacion: string | null;
  estado: string;
}

export function useEmpresas() {
  const [data, setData] = useState<EmpresaItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const API_BASE = import.meta.env.VITE_API_BASE_URL as string | undefined;
    const token = localStorage.getItem('auth_token');
    const tokenType = localStorage.getItem('auth_token_type') || 'Bearer';

    if (!API_BASE || !token) {
      return;
    }

    setLoading(true);
    setError(null);
    fetch(`${API_BASE}/api/empresas`, {
      headers: {
        'Accept': 'application/json',
        'Authorization': `${tokenType} ${token}`,
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`Error ${res.status}: ${text}`);
        }
        return res.json();
      })
      .then((json) => {
        const rows = Array.isArray(json?.data) ? json.data : [];
        setData(rows as EmpresaItem[]);
      })
      .catch((e: any) => setError(e?.message ?? 'Error inesperado'))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}
