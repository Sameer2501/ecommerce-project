import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { useCart } from '../../src/context/CartContext';
import AppButton from '../../src/components/Button';
import { useRouter } from 'expo-router';
import { createOrder } from '../../src/api/order.api';
import { useAuth } from '../../src/context/AuthContext';

import SafeScreen from '../../src/components/SafeScreen';

export default function Cart() {
    const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const router = useRouter();

    const handleCheckout = async () => {
        if (cartItems.length === 0) return;

        try {
            const orderData = {
                products: cartItems.map(item => ({
                    productId: item._id,
                    quantity: item.quantity
                })),
                shippingAddress: user.address,
                billingAddress: user.address,
                paymentMethod: 'cash_on_delivery', // Default for demo
            };

            const res = await createOrder(orderData);
            alert('Order placed successfully!');
            clearCart();
            router.push(`/order/${res.data.data._id}`);
        } catch (error) {
            alert(error.response?.data?.message || 'Checkout failed');
        }
    };

    if (cartItems.length === 0) {
        return (
            <SafeScreen style={styles.empty}>
                <Text style={styles.emptyText}>Your cart is empty</Text>
                <AppButton title="Start Shopping" onPress={() => router.push('/products')} />
            </SafeScreen>
        );
    }

    return (
        <SafeScreen style={styles.container}>
            <FlatList
                data={cartItems}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Image source={item.thumbnail} style={styles.image} contentFit="cover" />
                        <View style={styles.details}>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.price}>₹ {item.price}</Text>
                            <View style={styles.quantityContainer}>
                                <TouchableOpacity onPress={() => updateQuantity(item._id, item.quantity - 1)}>
                                    <Text style={styles.btn}>-</Text>
                                </TouchableOpacity>
                                <Text style={styles.qty}>{item.quantity}</Text>
                                <TouchableOpacity onPress={() => updateQuantity(item._id, item.quantity + 1)}>
                                    <Text style={styles.btn}>+</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        <TouchableOpacity onPress={() => removeFromCart(item._id)}>
                            <Text style={styles.remove}>Remove</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />

            <View style={styles.footer}>
                <Text style={styles.total}>Total: ₹ {cartTotal.toFixed(2)}</Text>
                <AppButton title="Place Order" onPress={handleCheckout} />
            </View>
        </SafeScreen>
    );
}

const styles = StyleSheet.create({
    container: { backgroundColor: '#f8f8f8' },
    empty: { justifyContent: 'center', alignItems: 'center', padding: 20 },
    emptyText: { fontSize: 18, marginBottom: 20 },
    item: {
        flexDirection: 'row',
        padding: 15,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        alignItems: 'center',
    },
    image: { width: 60, height: 60, borderRadius: 10 },
    details: { flex: 1, marginLeft: 15 },
    title: { fontWeight: 'bold' },
    price: { color: '#888' },
    quantityContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
    btn: { fontSize: 20, paddingHorizontal: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 5 },
    qty: { marginHorizontal: 15, fontSize: 16 },
    remove: { color: 'red', marginLeft: 10 },
    footer: { padding: 20, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#eee' },
    total: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
});
