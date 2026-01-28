import { View, Text, TouchableOpacity, ImageBackground, StyleSheet } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '../../src/context/AuthContext';
import Input from '../../src/components/Input';
import AppButton from '../../src/components/Button';
import SafeScreen from '../../src/components/SafeScreen';

export default function Login() {
  const router = useRouter();
  const { login, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      await login(email, password);
      router.replace('/home');
    } catch (error) {
      alert(error.response?.data?.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <SafeScreen style={{ flex: 1 }}>
      <ImageBackground
        source={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScqMQJGeOm3AhH7XZc9Gmd62oAMrENgVHzGw&s',
        }} // 👈 PASTE IMAGE LINK HERE
        style={styles.background}
      >
        {/* Optional dark overlay */}
        <View style={styles.overlay} />

        <View style={styles.card}>
          <Text style={styles.title}>Login</Text>

          <Text>Email</Text>
          <Input
            placeholder="Enter email"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={{ marginTop: 10 }}>Password</Text>
          <Input
            placeholder="Enter password"
            value={password}
            onChangeText={setPassword}
            secure
          />

          <AppButton
            title="Login"
            loading={loading}
            onPress={handleLogin}
          />

          <TouchableOpacity
            onPress={() => router.push('/register')}
            style={{ marginTop: 20, alignItems: 'center' }}
          >
            <Text style={{ color: 'blue' }}>
              Don't have an account? Register
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)', // 🔥 makes text readable
  },
  card: {
    width: '90%',
    backgroundColor: 'rgba(255,255,255,0.95)',
    padding: 20,
    borderRadius: 12,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
});
