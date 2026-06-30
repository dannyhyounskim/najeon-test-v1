"use client";

import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useState,
  ReactNode,
} from "react";

export type CartItem = {
  id: number;
  slug: string;
  name: string;
  price: number;
  size: string;
  color: string;
  bg: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  drawerOpen: boolean;
};

type CartAction =
  | { type: "ADD"; item: CartItem }
  | { type: "REMOVE"; id: number; size: string; color: string }
  | { type: "INCREMENT"; id: number; size: string; color: string }
  | { type: "DECREMENT"; id: number; size: string; color: string }
  | { type: "OPEN_DRAWER" }
  | { type: "CLOSE_DRAWER" };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const key = (i: CartItem) =>
        `${i.id}-${i.size}-${i.color}`;
      const existing = state.items.findIndex(
        (i) => key(i) === key(action.item)
      );
      if (existing >= 0) {
        const updated = [...state.items];
        updated[existing] = {
          ...updated[existing],
          quantity: updated[existing].quantity + action.item.quantity,
        };
        return { ...state, items: updated, drawerOpen: true };
      }
      return {
        ...state,
        items: [...state.items, action.item],
        drawerOpen: true,
      };
    }
    case "REMOVE":
      return {
        ...state,
        items: state.items.filter(
          (i) =>
            !(i.id === action.id && i.size === action.size && i.color === action.color)
        ),
      };
    case "INCREMENT":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.id && i.size === action.size && i.color === action.color
            ? { ...i, quantity: i.quantity + 1 }
            : i
        ),
      };
    case "DECREMENT":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.id && i.size === action.size && i.color === action.color
            ? { ...i, quantity: Math.max(1, i.quantity - 1) }
            : i
        ),
      };
    case "OPEN_DRAWER":
      return { ...state, drawerOpen: true };
    case "CLOSE_DRAWER":
      return { ...state, drawerOpen: false };
    default:
      return state;
  }
}

type CartContextType = {
  items: CartItem[];
  drawerOpen: boolean;
  totalItems: number;
  subtotal: number;
  addItem: (item: CartItem) => void;
  removeItem: (id: number, size: string, color: string) => void;
  increment: (id: number, size: string, color: string) => void;
  decrement: (id: number, size: string, color: string) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    drawerOpen: false,
  });

  const addItem = useCallback((item: CartItem) =>
    dispatch({ type: "ADD", item }), []);
  const removeItem = useCallback(
    (id: number, size: string, color: string) =>
      dispatch({ type: "REMOVE", id, size, color }),
    []
  );
  const increment = useCallback(
    (id: number, size: string, color: string) =>
      dispatch({ type: "INCREMENT", id, size, color }),
    []
  );
  const decrement = useCallback(
    (id: number, size: string, color: string) =>
      dispatch({ type: "DECREMENT", id, size, color }),
    []
  );
  const openDrawer = useCallback(() => dispatch({ type: "OPEN_DRAWER" }), []);
  const closeDrawer = useCallback(() => dispatch({ type: "CLOSE_DRAWER" }), []);

  const totalItems = state.items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = state.items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        drawerOpen: state.drawerOpen,
        totalItems,
        subtotal,
        addItem,
        removeItem,
        increment,
        decrement,
        openDrawer,
        closeDrawer,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
