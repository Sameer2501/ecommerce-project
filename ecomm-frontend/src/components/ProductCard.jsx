import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';

export default function ProductCard({ product }) {
  const router = useRouter();

  const [imgUri, setImgUri] = useState(product.thumbnail || (product.images && product.images[0]));
  const fallbackImg = 'https://reactnative.dev/img/tiny_logo.png';

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/product/${product._id}`)}
    >
      <Image
        source={imgUri || fallbackImg}
        style={styles.image}
        contentFit="cover"
        transition={500}
        placeholder={{ uri: 'https://via.placeholder.com/150?text=Loading...' }}
        onError={() => {
          if (imgUri !== fallbackImg) {
            console.log('Falling back for:', product.title);
            setImgUri(fallbackImg);
          }
        }}
      />

      <View style={styles.info}>
        <Text style={styles.brand}>{product.brand}</Text>
        <Text style={styles.title}>{product.title}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹ {product.price}</Text>
          {product.discountPercentage > 0 && (
            <Text style={styles.discount}>-{product.discountPercentage}%</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginBottom: 15,
    padding: 10,
    borderRadius: 10,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginBottom: 8,
    backgroundColor: '#eee',
  },
  title: {
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 4,
  },
  brand: {
    color: '#888',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  info: {
    padding: 5,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  price: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  discount: {
    color: 'green',
    fontSize: 12,
    marginLeft: 10,
    fontWeight: 'bold',
  },
});
