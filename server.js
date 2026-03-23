// C:\Users\유2023610042\Desktop\archnat\archnat-core\server.js

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// [Middleware]
app.use(cors());
app.use(express.json());

// [Routes]
// 서버 상태 확인용 헬스체크
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'Running', 
    system: 'Archnat Core', 
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// [Error Handling] - 잘못된 경로 접근 시
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// [Server Activation]
app.listen(PORT, () => {
  console.log(`
  ==========================================
   🚀 ARCHNAT CORE SERVER IS READY
   📡 Listening on: http://localhost:${PORT}
   📅 Started at: ${new Date().toLocaleString()}
  ==========================================
  `);
});