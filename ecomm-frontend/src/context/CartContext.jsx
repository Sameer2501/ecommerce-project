import { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        loadCart();
    }, []);

    const loadCart = async () => {
        const savedCart = await AsyncStorage.getItem('cart');
        if (savedCart) setCartItems(JSON.parse(savedCart));
    };

    const saveCart = async (items) => {
        await AsyncStorage.setItem('cart', JSON.stringify(items));
    };

    const addToCart = (product) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item._id === product._id);
            let newCart;
            if (existing) {
                newCart = prev.map((item) =>
                    item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                newCart = [...prev, { ...product, quantity: 1 }];
            }
            saveCart(newCart);
            return newCart;
        });
    };

    const removeFromCart = (id) => {
        setCartItems((prev) => {
            const newCart = prev.filter((item) => item._id !== id);
            saveCart(newCart);
            return newCart;
        });
    };

    const updateQuantity = (id, quantity) => {
        setCartItems((prev) => {
            const newCart = prev.map((item) =>
                item._id === id ? { ...item, quantity: Math.max(1, quantity) } : item
            );
            saveCart(newCart);
            return newCart;
        });
    };

    const clearCart = () => {
        setCartItems([]);
        saveCart([]);
    };

    const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
