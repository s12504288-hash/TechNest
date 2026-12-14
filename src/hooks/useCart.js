import { useState, useEffect } from "react";

let sharedCart = [];
let listeners = [];

function useCart() {
  const [cart, setCart] = useState(sharedCart);

  useEffect(() => {
    const updateCart = (newCart) => {
      setCart(newCart);
    };

    listeners.push(updateCart);

    return () => {
      listeners = listeners.filter(listener => listener !== updateCart);
    };
  }, []);

  function update(newCart) {
    sharedCart = newCart;
    localStorage.setItem("cart", JSON.stringify(newCart));
    listeners.forEach(listener => listener(newCart));
  }

  function addItem(item) {
    update([...sharedCart, item]);
  }

  function removeItem(item) {
    update(sharedCart.filter(product => product !== item));
  }

  function clearCart() {
    update([]);
  }

  return { cart, addItem, removeItem, clearCart };
}

export default useCart;