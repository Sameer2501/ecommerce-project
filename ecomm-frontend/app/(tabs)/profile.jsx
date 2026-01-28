import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import SafeScreen from '../../src/components/SafeScreen';
import AppButton from '../../src/components/Button';
import { useAuth } from '../../src/context/AuthContext';

export default function Profile() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  return (
    <SafeScreen style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>{user?.firstName} {user?.lastName}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <Text style={styles.phone}>{user?.phone}</Text>

        <View style={styles.addressSection}>
          <Text style={styles.addressTitle}>Shipping Address:</Text>
          <Text>{user?.address?.address}</Text>
          <Text>{user?.address?.city}, {user?.address?.state} {user?.address?.postalCode}</Text>
          <Text>{user?.address?.country}</Text>
        </View>
      </View>

      <AppButton title="Logout" onPress={handleLogout} />
    </SafeScreen>
  );
}



const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, backgroundColor: '#f8f8f8' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 10, marginBottom: 20, elevation: 2 },
  name: { fontSize: 20, fontWeight: 'bold' },
  email: { color: '#666', marginTop: 5 },
  phone: { color: '#666', marginTop: 2 },
  addressSection: { marginTop: 15, borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 10 },
  addressTitle: { fontWeight: 'bold', marginBottom: 5 },
});
