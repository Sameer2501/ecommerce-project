import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { getAllProducts } from '../../src/api/product.api';
import ProductCard from '../../src/components/ProductCard';
import Loader from '../../src/components/Loader';

import SafeScreen from '../../src/components/SafeScreen';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllProducts({ limit: 4 })
      .then(res => setProducts(res.data.data.products))
      .finally(() => setLoading(false));
  }, []);

  return (
    <SafeScreen style={styles.container}>
      <Text style={styles.header}>
        Welcome to E-Commerce App
      </Text>

      <Text style={styles.subHeader}>Top Products</Text>

      {loading ? <Loader /> : (
        <FlatList
          data={products}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => <ProductCard product={item} />}
        />
      )}
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f9f9f9' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  subHeader: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#666' }
});
