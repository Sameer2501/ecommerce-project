import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { getProductById } from '../../src/api/product.api';
import Loader from '../../src/components/Loader';
import AppButton from '../../src/components/Button';
import { useCart } from '../../src/context/CartContext';

import SafeScreen from '../../src/components/SafeScreen';

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    getProductById(id).then(res => {
      setProduct(res.data.data);
    });
  }, []);

  if (!product) return <Loader />;

  return (
    <SafeScreen>
      <ScrollView style={styles.container}>
        <Image
          source={product.thumbnail || (product.images && product.images[0])}
          style={styles.image}
          contentFit="cover"
          placeholder={{ uri: 'https://via.placeholder.com/300?text=Loading...' }}
        />

        <View style={styles.details}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.brand}>Brand: {product.brand}</Text>
          <Text style={styles.price}>₹ {product.price}</Text>

          <Text style={styles.description}>
            {product.description}
          </Text>

          <Text style={[styles.stock, { color: product.stock > 0 ? 'green' : 'red' }]}>
            {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
          </Text>

          <AppButton
            title="Add to Cart"
            onPress={() => {
              addToCart(product);
              alert('Added to cart!');
            }}
            disabled={product.stock <= 0}
          />
        </View>
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 300 },
  details: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold' },
  brand: { fontSize: 16, color: '#666', marginVertical: 5 },
  price: { fontSize: 20, fontWeight: 'bold', color: '#000', marginVertical: 10 },
  description: { fontSize: 16, color: '#444', lineHeight: 22, marginVertical: 15 },
  stock: { fontWeight: 'bold', marginBottom: 20 }
});
