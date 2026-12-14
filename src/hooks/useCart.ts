import { useState, useEffect } from "react";

let sharedCart: string[] = [];
let listeners: ((cart: string[]) => void)[] = [];

function useCart() {
  const [cart, setCart] = useState<string[]>(sharedCart);

  useEffect(() => {
    const updateCart = (newCart: string[]) => {
      setCart(newCart);
    };

    listeners.push(updateCart);

    return () => {
      listeners = listeners.filter(listener => listener !== updateCart);
    };
  }, []);

  function update(newCart: string[]) {
    sharedCart = newCart;
    localStorage.setItem("cart", JSON.stringify(newCart));
    listeners.forEach(listener => listener(newCart));
  }

  function addItem(item: string) {
    update([...sharedCart, item]);
  }

  function removeItem(item: string) {
    update(sharedCart.filter(product => product !== item));
  }

  function clearCart() {
    update([]);
  }

  return { cart, addItem, removeItem, clearCart };
}

export default useCart;