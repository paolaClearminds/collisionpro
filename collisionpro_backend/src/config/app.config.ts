export default () => ({
  port: parseInt(process.env.PORT, 10) || 3000,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3001',
  // Agregar más configuraciones según sea necesario
  // database: {
  //   url: process.env.DATABASE_URL,
  // },
  // jwt: {
  //   secret: process.env.JWT_SECRET,
  //   expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  // },
});

