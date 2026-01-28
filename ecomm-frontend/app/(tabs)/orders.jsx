import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { getMyOrders } from '../../src/api/order.api';
import { useRouter } from 'expo-router';
import Loader from '../../src/components/Loader';
import SafeScreen from '../../src/components/SafeScreen';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      getMyOrders()
        .then(res => {
          setOrders(res.data.data.orders);
        })
        .catch(err => console.log('Fetch orders error:', err))
        .finally(() => setLoading(false));
    }, [])
  );

  if (loading) return <Loader />;

  if (orders.length === 0) {
    return (
      <SafeScreen style={styles.emptyContainer}>
        <Text style={styles.emptyText}>You haven't placed any orders yet.</Text>
      </SafeScreen>
    );
  }

  return (
    <SafeScreen>
      <FlatList
        data={orders}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ padding: 15 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.orderCard}
            onPress={() => router.push(`/order/${item._id}`)}
          >
            <View style={styles.orderHeader}>
              <Text style={styles.orderId}>Order #{item._id.slice(-6).toUpperCase()}</Text>
              <Text style={[styles.status, { color: item.status === 'delivered' ? 'green' : '#f39c12' }]}>
                {item.status.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.date}>{new Date(item.createdAt).toLocaleDateString()}</Text>
            <Text style={styles.total}>Total: ₹ {item.grandTotal.toFixed(2)}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  emptyContainer: { justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#666' },
  orderCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  orderId: { fontWeight: 'bold', fontSize: 16 },
  status: { fontWeight: '600', fontSize: 12 },
  date: { color: '#888', fontSize: 13, marginBottom: 5 },
  total: { fontWeight: 'bold', fontSize: 15, color: '#333' }
});

