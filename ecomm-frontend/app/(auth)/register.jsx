import { View, Text } from 'react-native';
import { useState } from 'react';
import Input from '../../src/components/Input';
import AppButton from '../../src/components/Button';
import { registerUser } from '../../src/api/auth.api';
import { useRouter } from 'expo-router';

import SafeScreen from '../../src/components/SafeScreen';
import { ScrollView } from 'react-native';

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    address: {
      address: '',
      city: '',
      state: '',
      postalCode: '',
      country: '',
    },
  });

  const handleRegister = async () => {
    try {
      await registerUser(form);
      alert('Registration successful!');
      router.replace('/login');
    } catch (error) {
      alert(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <SafeScreen>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 20 }}>Register</Text>

        <Input placeholder="First Name" value={form.firstName} onChangeText={(v) => setForm({ ...form, firstName: v })} />
        <Input placeholder="Last Name" value={form.lastName} onChangeText={(v) => setForm({ ...form, lastName: v })} />
        <Input placeholder="Email" value={form.email} onChangeText={(v) => setForm({ ...form, email: v })} />
        <Input placeholder="Password" value={form.password} secure onChangeText={(v) => setForm({ ...form, password: v })} />
        <Input placeholder="Phone" value={form.phone} onChangeText={(v) => setForm({ ...form, phone: v })} />

        <Text style={{ fontWeight: 'bold', marginTop: 10 }}>Address</Text>
        <Input placeholder="Street Address" value={form.address.address} onChangeText={(v) => setForm({ ...form, address: { ...form.address, address: v } })} />
        <Input placeholder="City" value={form.address.city} onChangeText={(v) => setForm({ ...form, address: { ...form.address, city: v } })} />
        <Input placeholder="State" value={form.address.state} onChangeText={(v) => setForm({ ...form, address: { ...form.address, state: v } })} />
        <Input placeholder="Postal Code" value={form.address.postalCode} onChangeText={(v) => setForm({ ...form, address: { ...form.address, postalCode: v } })} />
        <Input placeholder="Country" value={form.address.country} onChangeText={(v) => setForm({ ...form, address: { ...form.address, country: v } })} />

        <AppButton title="Register" onPress={handleRegister} />
      </ScrollView>
    </SafeScreen>
  );
}
