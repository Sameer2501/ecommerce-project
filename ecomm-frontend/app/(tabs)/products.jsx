import { FlatList, View, TextInput, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useEffect, useState } from 'react';
import { getAllProducts } from '../../src/api/product.api';
import ProductCard from '../../src/components/ProductCard';
import Loader from '../../src/components/Loader';

import SafeScreen from '../../src/components/SafeScreen';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ totalPages: 1 });

  useEffect(() => {
    fetchProducts();
  }, [page, search]);

  const fetchProducts = () => {
    setLoading(true);
    getAllProducts({ page, limit: 10, search })
      .then(res => {
        setProducts(res.data.data.products);
        setPagination(res.data.data.pagination);
      })
      .finally(() => setLoading(false));
  };

  return (
    <SafeScreen style={styles.container}>
      <TextInput
        style={styles.searchBar}
        placeholder="Search products..."
        value={search}
        onChangeText={(text) => {
          setSearch(text);
          setPage(1); // Reset to first page on search
        }}
      />

      {loading && page === 1 ? (
        <Loader />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => <ProductCard product={item} />}
          ListFooterComponent={() => (
            <View style={styles.pagination}>
              <TouchableOpacity
                disabled={page === 1}
                onPress={() => setPage(page - 1)}
                style={[styles.pageBtn, page === 1 && styles.disabled]}
              >
                <Text>Prev</Text>
              </TouchableOpacity>

              <Text style={styles.pageText}>Page {page} of {pagination.totalPages}</Text>

              <TouchableOpacity
                disabled={page === pagination.totalPages}
                onPress={() => setPage(page + 1)}
                style={[styles.pageBtn, page === pagination.totalPages && styles.disabled]}
              >
                <Text>Next</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#f5f5f5', padding: 10 },
  searchBar: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  pageBtn: {
    padding: 10,
    marginHorizontal: 15,
    backgroundColor: '#fff',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  pageText: { fontSize: 16, fontWeight: 'bold' },
  disabled: { opacity: 0.5 },
});
