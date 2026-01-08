import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function LoginScreen({ navigation }) {
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (password === 'mirsad2024') {
      navigation.replace('Dashboard');
    } else {
      alert('Wrong password');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏀 MIRSAD ADMIN</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        placeholderTextColor="#999"
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 40 },
  input: { borderWidth: 2, borderColor: '#000', padding: 12, marginBottom: 20, borderRadius: 8, fontSize: 16 },
  button: { backgroundColor: '#ef4444', padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});
