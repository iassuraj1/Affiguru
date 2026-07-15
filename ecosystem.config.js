module.exports = {
  apps: [
    {
      name: 'affiguru-backend',
      script: './backend/server.js',
      cwd: '.',
      env: {
        NODE_ENV: 'production',
        PORT: 5000,
        MONGO_URI: 'mongodb://localhost:27017/affiguru'
      },
      env_production: {
        NODE_ENV: 'production'
      }
    }
  ]
};
