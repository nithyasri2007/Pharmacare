import { useState, useEffect } from "react";
import { cartService } from "../services";
import { useAuth } from "../hooks/useAuth";
import { CartContext } from "./cartContextDef";

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  // Fetch cart when user is authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      fetchCart();
    } else {
      setCart(null);
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const data = await cartService.getCart();
      if (data.success) {
        setCart(data.data);
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (medicineId, quantity = 1) => {
    try {
      const data = await cartService.addToCart({ medicineId, quantity });
      if (data.success) {
        setCart(data.data);
        return { success: true, message: "Added to cart successfully" };
      }
      return { success: false, message: data.message };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Failed to add to cart",
      };
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    try {
      const data = await cartService.updateCartItem(itemId, quantity);
      if (data.success) {
        setCart(data.data);
        return { success: true };
      }
      return { success: false, message: data.message };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Failed to update cart",
      };
    }
  };

  const removeItem = async (itemId) => {
    try {
      const data = await cartService.removeFromCart(itemId);
      if (data.success) {
        setCart(data.data);
        return { success: true, message: "Item removed from cart" };
      }
      return { success: false, message: data.message };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Failed to remove item",
      };
    }
  };

  const clearCart = async () => {
    try {
      const data = await cartService.clearCart();
      if (data.success) {
        setCart(data.data);
        return { success: true };
      }
      return { success: false, message: data.message };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Failed to clear cart",
      };
    }
  };

  const getCartCount = () => {
    return cart?.items?.length || 0;
  };

  const getCartTotal = () => {
    return cart?.totalAmount || 0;
  };

  const value = {
    cart,
    loading,
    fetchCart,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    getCartCount,
    getCartTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
