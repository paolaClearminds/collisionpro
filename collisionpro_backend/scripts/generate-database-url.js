// Script para generar el DATABASE_URL correctamente codificado
// Uso: node scripts/generate-database-url.js

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🔧 Generador de DATABASE_URL para Prisma\n');

rl.question('URL de Supabase (ej: https://xxxxx.supabase.co): ', (supabaseUrl) => {
  rl.question('Contraseña de la base de datos: ', (password) => {
    rl.question('Puerto (5432 para directo, 6543 para pooler): ', (port) => {
      rl.question('¿Usar pooler? (s/n): ', (usePooler) => {
        const projectRef = supabaseUrl.replace('https://', '').replace('.supabase.co', '');
        
        // Codificar la contraseña para URL
        const encodedPassword = encodeURIComponent(password);
        
        // Determinar el host
        let host;
        if (usePooler.toLowerCase() === 's') {
          // Para pooler, usar el formato: aws-0-us-west-2.pooler.supabase.com
          // Pero mejor usar el connection string directo de Supabase
          host = `db.${projectRef}.supabase.co`;
        } else {
          host = `db.${projectRef}.supabase.co`;
        }
        
        // Construir el connection string
        const databaseUrl = `postgresql://postgres.${projectRef}:${encodedPassword}@${host}:${port || '5432'}/postgres?schema=public`;
        
        console.log('\n✅ DATABASE_URL generado:\n');
        console.log(databaseUrl);
        console.log('\n📝 Copia esto a tu archivo .env\n');
        
        rl.close();
      });
    });
  });
});

