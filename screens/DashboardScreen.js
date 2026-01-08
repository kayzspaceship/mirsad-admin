import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { getDocs, collection } from 'firebase/firestore';
import { db } from '../App';

export default function DashboardScreen({ navigation }) {
  const [dates, setDates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDates();
  }, []);

  const loadDates = async () => {
    try {
      const settingsDocs = await getDocs(collection(db, 'settings'));
      const dateList = settingsDocs.docs.map(doc => doc.id).sort().reverse();
      setDates(dateList);
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    navigation.replace('Login');
  };

  if (loading) return <View style={styles.container}><Text>Loading...</Text></View>;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📊 MIRSAD ADMIN</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.list}>
        {dates.map(date => (
          <TouchableOpacity
            key={date}
            style={styles.dateItem}
            onPress={() => navigation.navigate('Settings', { date })}
          >
            <Text style={styles.dateText}>
              {new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </Text>
            <Text style={styles.editText}>→</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.addBtn} onPress={() => {
        const newDate = new Date().toLocaleDateString('en-CA');
        navigation.navigate('Settings', { date: newDate });
      }}>
        <Text style={styles.addBtnText}>+ New Date</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 40 },
  title: { fontSize: 28, fontWeight: 'bold' },
  logoutBtn: { backgroundColor: '#ef4444', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 6 },
  logoutText: { color: '#fff', fontWeight: 'bold' },
  list: { flex: 1, paddingHorizontal: 20 },
  dateItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f3f4f6', padding: 15, marginVertical: 8, borderRadius: 8, borderWidth: 2, borderColor: '#000' },
  dateText: { fontWeight: 'bold', fontSize: 16 },
  editText: { fontWeight: 'bold', fontSize: 16 },
  addBtn: { backgroundColor: '#22c55e', padding: 20, margin: 20, borderRadius: 8, alignItems: 'center' },
  addBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});
