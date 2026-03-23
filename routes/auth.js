// C:\Users\유2023610042\Desktop\archnat\archnat-core\routes\auth.js

const express = require('express');
const router = express.Router();

// [임시] DB 연결 전 메모리 저장소
let tempUsers = [];

// 회원가입 엔드포인트
router.post('/signup', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ message: "필수 정보가 누락되었습니다." });
  }

  tempUsers.push({ email, password });
  console.log(`[New Guardian]: ${email}`);
  
  res.status(201).json({ 
    success: true, 
    message: "가디언 등록이 완료되었습니다." 
  });
});

// 로그인 엔드포인트
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = tempUsers.find(u => u.email === email && u.password === password);

  if (user) {
    res.json({ 
      success: true, 
      user: { email, nickname: email.split('@')[0], role: 'Guardian' } 
    });
  } else {
    res.status(401).json({ success: false, message: "이메일 또는 비밀번호가 일치하지 않습니다." });
  }
});

module.exports = router;