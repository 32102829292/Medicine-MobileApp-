import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome5, MaterialIcons } from '@expo/vector-icons';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    setError('');

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (email === 'admin' && password === 'admin') {
      navigation.replace('MainDrawer');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.loginBox}>
        <View style={styles.header}>
          <FontAwesome5 name="capsules" size={36} color="#fff" />
          <Text style={styles.title}>MedIcine Portal Login</Text>
          <Text style={styles.subtitle}>Medicine inventory System</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Email</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="email" size={20} color="#555" style={{ marginRight: 10 }} />
            <TextInput
              placeholder="Enter your email address..."
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.input}
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputContainer}>
            <FontAwesome5 name="key" size={18} color="#555" style={{ marginRight: 10 }} />
            <TextInput
              placeholder="Enter your password..."
              placeholderTextColor="#999"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              style={styles.input}
            />
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Log In</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Prevention is better than cure.</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e0f7fa',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  loginBox: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#fff8f0',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 8
  },
  header: {
    backgroundColor: '#0c2233',
    paddingVertical: 28,
    paddingHorizontal: 24,
    borderBottomWidth: 3,
    borderBottomColor: '#11508b',
    alignItems: 'center'
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#fff',
    marginTop: 8,
    marginBottom: 4
  },
  subtitle: {
    fontSize: 14,
    color: '#dcedc8',
    textAlign: 'center'
  },
  form: {
    padding: 28
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#5a3e36',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1bfa7',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 18,
    backgroundColor: '#fff4e6'
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: 15,
    color: '#5a3e36'
  },
  error: {
    color: '#c62828',
    fontSize: 14,
    marginBottom: 16,
    backgroundColor: '#ffebee',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#c62828'
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#0c2233',
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5
  },
  footer: {
    backgroundColor: '#f1f8e9',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#dcedc8',
    alignItems: 'center'
  },
  footerText: {
    fontSize: 12,
    color: '#5a3e36',
    letterSpacing: 0.5,
    textAlign: 'center'
  }
});
