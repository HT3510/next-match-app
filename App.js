// App.js - Matching Screen Component (React Native / Expo)
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';

export default function App() {
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    // APIからデータ取得（初期デモデータ）
    setRecommendations([
      { id: 2, name: "アリス", age: 26, matchScore: 85, commonValues: ["隠れ家グルメ"], bio: "美味しいお店巡りが好きです！" }
    ]);
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>本日の価値観マッチ</Text>
      {recommendations.map(user => (
        <View key={user.id} style={styles.card}>
          <Text style={styles.name}>{user.name}, {user.age}歳</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>相性度 {user.matchScore}%</Text>
          </View>
          <Text style={styles.commonTitle}>共通のこだわり:</Text>
          {user.commonValues.map((val, idx) => (
            <Text key={idx} style={styles.tag}>• {val}</Text>
          ))}
          <TouchableOpacity style={styles.likeButton}>
            <Text style={styles.likeText}>いいね！を送る</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  header: { fontSize: 22, fontWeight: 'bold', marginTop: 40, marginBottom: 20 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 20, marginBottom: 15, elevation: 3 },
  name: { fontSize: 18, fontWeight: 'bold' },
  badge: { backgroundColor: '#e1f5fe', padding: 6, borderRadius: 6, alignSelf: 'flex-start', marginVertical: 8 },
  badgeText: { color: '#0288d1', fontWeight: 'bold' },
  commonTitle: { fontSize: 12, color: '#666', marginTop: 5 },
  tag: { fontSize: 14, color: '#333' },
  likeButton: { backgroundColor: '#ff4081', padding: 12, borderRadius: 8, marginTop: 15, alignItems: 'center' },
  likeText: { color: '#fff', fontWeight: 'bold' }
});
