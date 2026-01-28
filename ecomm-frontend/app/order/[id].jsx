import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { getOrderById } from '../../src/api/order.api';
import Loader from '../../src/components/Loader';
import SafeScreen from '../../src/components/SafeScreen';

export default function OrderDetails() {
  const { id } = useLocalSearchParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    getOrderById(id)
      .then(res => {
        setOrder(res.data.data);
      })
      .catch(err => {
        console.log('Fetch order details error:', err);
      });
  }, [id]);

  if (!order) return <Loader />;

  return (
    <SafeScreen style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Order Details</Text>
        <Text style={styles.orderIdText}>#{order._id.slice(-8).toUpperCase()}</Text>
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.row}>
          <Text style={styles.label}>Status</Text>
          <Text style={[styles.value, styles.statusBadge]}>{order.status.toUpperCase()}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Placed On</Text>
          <Text style={styles.value}>{new Date(order.createdAt).toLocaleDateString()}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Payment</Text>
          <Text style={styles.value}>{order.paymentStatus.toUpperCase()}</Text>
        </View>
        <View style={{ marginVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' }} />
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Grand Total</Text>
          <Text style={styles.totalAmount}>₹ {order.grandTotal.toFixed(2)}</Text>
        </View>
      </View>

      <Text style={styles.subHeading}>Products</Text>
      <FlatList
        data={order.products}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={item.thumbnail} style={styles.thumbnail} contentFit="cover" />
            <View style={styles.itemInfo}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemSubtitle}>Qty: {item.quantity} x ₹ {item.price}</Text>
            </View>
            <Text style={styles.itemTotal}>₹ {item.total.toFixed(2)}</Text>
          </View>
        )}
      />

      <View style={styles.addressSection}>
        <Text style={styles.subHeading}>Shipping Address</Text>
        <View style={styles.addressCard}>
          <Text style={styles.addressText}>{order.shippingAddress?.address}</Text>
          <Text style={styles.addressText}>
            {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.postalCode}
          </Text>
          <Text style={styles.addressText}>{order.shippingAddress?.country}</Text>
        </View>
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  header: { padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
  heading: { fontSize: 22, fontWeight: 'bold' },
  orderIdText: { color: '#888', fontSize: 13, marginTop: 4 },
  summaryCard: { backgroundColor: '#fff', margin: 15, padding: 15, borderRadius: 10, elevation: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  label: { color: '#666' },
  value: { fontWeight: '500' },
  statusBadge: { color: '#f39c12' },
  totalRow: { paddingTop: 10, flexDirection: 'row', justifyContent: 'space-between' },
  totalLabel: { fontWeight: 'bold', fontSize: 16 },
  totalAmount: { fontWeight: 'bold', fontSize: 18, color: '#000' },
  subHeading: { fontSize: 16, fontWeight: 'bold', marginLeft: 20, marginBottom: 10, marginTop: 10 },
  item: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: '#fff', marginHorizontal: 15, marginBottom: 10, borderRadius: 10 },
  thumbnail: { width: 50, height: 50, borderRadius: 5 },
  itemInfo: { flex: 1, marginLeft: 15 },
  itemTitle: { fontWeight: '500' },
  itemSubtitle: { color: '#888', fontSize: 12 },
  itemTotal: { fontWeight: 'bold' },
  addressSection: { paddingBottom: 20 },
  addressCard: { backgroundColor: '#fff', marginHorizontal: 15, padding: 15, borderRadius: 10 },
  addressText: { color: '#444', lineHeight: 20 }
});
