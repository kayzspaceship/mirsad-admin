import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, Picker } from 'react-native';
import { getDocs, collection, getDoc, doc, setDoc } from 'firebase/firestore';
import { db } from '../App';

export default function SettingsScreen({ navigation, route }) {
  const { date } = route.params;
  const [players, setPlayers] = useState([]);
  const [selectedPlayerId, setSelectedPlayerId] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [date]);

  const loadData = async () => {
    try {
      const allPlayers = await getDocs(collection(db, 'players'));
      setPlayers(allPlayers.docs.map(doc => ({ id: parseInt(doc.id), ...doc.data() })));

      const settingsDoc = await getDoc(doc(db, 'settings', date));
      if (settingsDoc.exists()) {
        setSelectedPlayerId(String(settingsDoc.data().playerId));
      }
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!selectedPlayerId) {
      alert('Please select a player');
      return;
    }
    try {
      await setDoc(doc(db, 'settings', date), { playerId: parseInt(selectedPlayerId) });
      alert('Saved!');
      navigation.goBack();
    } catch (error) {
      console.error('Error:', error);
      alert('Error saving');
    }
  };

  const selectedPlayer = players.find(p => String(p.id) === selectedPlayerId);

  if (loading) return <View style={styles.container}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          {new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </Text>
      </View>

      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedPlayerId}
          onValueChange={setSelectedPlayerId}
          style={styles.picker}
        >
          <Picker.Item label="Select Player..." value="" />
          {players.map(p => (
            <Picker.Item key={p.id} label={`${p.name} (${p.team})`} value={String(p.id)} />
          ))}
        </Picker>
      </View>

      {selectedPlayer && (
        <View style={styles.preview}>
          <Image
            source={{ uri: selectedPlayer.imageUrl }}
            style={styles.image}
          />
          <Text style={styles.playerName}>{selectedPlayer.name}</Text>
        </View>
      )}

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelBtnText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 40 },
  header: { padding: 20, borderBottomWidth: 2, borderBottomColor: '#000' },
  title: { fontSize: 24, fontWeight: 'bold' },
  pickerContainer: { borderWidth: 2, borderColor: '#000', margin: 20, borderRadius: 8 },
  picker: { height: 200 },
  preview: { alignItems: 'center', marginVertical: 20, backgroundColor: '#f3f4f6', padding: 20, marginHorizontal: 20, borderRadius: 8, borderWidth: 2, borderColor: '#000' },
  image: { width: 150, height: 210, borderRadius: 8, marginBottom: 10 },
  playerName: { fontWeight: 'bold', fontSize: 16 },
  buttons: { flexDirection: 'row', gap: 10, padding: 20, marginBottom: 40 },
  saveBtn: { flex: 1, backgroundColor: '#22c55e', padding: 15, borderRadius: 8, alignItems: 'center' },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  cancelBtn: { flex: 1, backgroundColor: '#6b7280', padding: 15, borderRadius: 8, alignItems: 'center' },
  cancelBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});
