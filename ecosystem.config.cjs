module.exports = {
  apps: [{
    name: "mediapp-backend",
    script: "./src/server.js",
    env: {
      "NODE_ENV": "production",
      "PORT": 3000,
      "DB_HOST": "localhost",
      "DB_PORT": 3306,
      "DB_USER": "wwcaam_mediapp",
      "DB_PASS": "CaaMth2025Access",
      "DB_NAME": "wwcaam_caamth2025_caamth_MediApp",
      "JWT_SECRET": "Q2FhbXRoX0pXVC1TZWNyZXRvXzIwMjUjQCMhXy1fU2VndXJv"
    }
  }]
};
