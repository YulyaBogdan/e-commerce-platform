export default () => ({
  NODE_ENV: process.env.NODE_ENV ?? 'local',
  PORT: parseInt(process.env.PORT ?? '3000', 10),
});
