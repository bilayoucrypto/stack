import { create } from 'zustand';
import { supabase, Product } from '../lib/supabase';

export interface CartItemWithProduct {
  id: string;
  product_id: string;
  quantity: number;
  variant?: any;
  product: Product;
}

interface CartStore {
  items: CartItemWithProduct[];
  isOpen: boolean;
  isLoading: boolean;
  fetchCart: () => Promise<void>;
  addItem: (productId: string, quantity: number, variant?: any) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  openCart: () => void;
  closeCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isOpen: false,
  isLoading: false,

  fetchCart: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      set({ items: [] });
      return;
    }

    set({ isLoading: true });
    const { data, error } = await supabase
      .from('cart_items')
      .select('*, product:products(*)')
      .eq('user_id', user.id);

    if (!error && data) {
      set({ items: data as CartItemWithProduct[], isLoading: false });
    } else {
      set({ isLoading: false });
    }
  },

  addItem: async (productId: string, quantity: number, variant?: any) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const existingItem = get().items.find(
      item => item.product_id === productId && JSON.stringify(item.variant) === JSON.stringify(variant)
    );

    if (existingItem) {
      await get().updateQuantity(existingItem.id, existingItem.quantity + quantity);
    } else {
      const { error } = await supabase
        .from('cart_items')
        .insert({
          user_id: user.id,
          product_id: productId,
          quantity,
          variant,
        });

      if (!error) {
        await get().fetchCart();
      }
    }
  },

  updateQuantity: async (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      await get().removeItem(itemId);
      return;
    }

    const { error } = await supabase
      .from('cart_items')
      .update({ quantity })
      .eq('id', itemId);

    if (!error) {
      set(state => ({
        items: state.items.map(item =>
          item.id === itemId ? { ...item, quantity } : item
        ),
      }));
    }
  },

  removeItem: async (itemId: string) => {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', itemId);

    if (!error) {
      set(state => ({
        items: state.items.filter(item => item.id !== itemId),
      }));
    }
  },

  clearCart: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('user_id', user.id);

    if (!error) {
      set({ items: [] });
    }
  },

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),

  getTotal: () => {
    return get().items.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);
  },

  getItemCount: () => {
    return get().items.reduce((count, item) => count + item.quantity, 0);
  },
}));
