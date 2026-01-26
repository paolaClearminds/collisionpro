# Módulo de Supabase

Este módulo proporciona acceso a Supabase en toda la aplicación.

## Uso

### Inyectar el servicio en cualquier módulo:

```typescript
import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable()
export class TuServicio {
  constructor(private supabaseService: SupabaseService) {}

  async ejemplo() {
    // Cliente para operaciones del lado del cliente
    const client = this.supabaseService.getClient();
    
    // Cliente admin para operaciones del servidor (bypass RLS)
    const adminClient = this.supabaseService.getAdminClient();
    
    // Ejemplo de consulta
    const { data, error } = await client
      .from('tu_tabla')
      .select('*');
    
    return data;
  }
}
```

## Clientes disponibles

- `getClient()`: Cliente con anon key (respeta Row Level Security)
- `getAdminClient()`: Cliente con service role key (bypass RLS, solo para operaciones del servidor)

