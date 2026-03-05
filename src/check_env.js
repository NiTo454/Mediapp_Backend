require('dotenv').config();
console.log('JWT?', !!process.env.JWT_SECRET);
console.log('DB_PASSWORD?', !!process.env.DB_PASSWORD);
console.log('DB_PASS?', !!process.env.DB_PASS);
