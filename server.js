// server.js - Simple Matching API Base
const express = require('express');
const app = express();
app.use(express.json());

// 模擬データベース（ユーザー情報と価値観データ）
let users = [
  { id: 1, name: "秀広", values: ["隠れ家グルメ", "ドライブ", "猫好きな人と話したい"], matches: [] },
  { id: 2, name: "アリス", values: ["隠れ家グルメ", "カフェ巡り", "インドア"], matches: [] },
  { id: 3, name: "ボブ", values: ["アウトドア", "筋トレ"], matches: [] }
];

// 価値観のマッチ度を計算して一覧を返す（With風アルゴリズムの土台）
app.get('/api/recommendations/:userId', (req, res) => {
  const currentUserId = parseInt(req.params.userId);
  const currentUser = users.find(u => u.id === currentUserId);

  if (!currentUser) return res.status(404).send('User not found');

  // 共通の「価値観タグ」が多い順にソート
  const recommended = users
    .filter(u => u.id !== currentUserId)
    .map(user => {
      const commonValues = user.values.filter(val => currentUser.values.includes(val));
      const matchScore = Math.round((commonValues.length / Math.max(currentUser.values.length, 1)) * 100);
      return { ...user, matchScore, commonValues };
    })
    .sort((a, b) => b.matchScore - a.matchScore);

  res.json(recommended);
});

app.listen(3000, () => console.log('Matching API running on port 3000'));
