import { useState, useEffect } from "react";

export function useCart() {
     const [cart, setCart] = useState(() => {
          try {
               const savedCart = localStorage.getItem(
                    "devburger:cartInfo"
               );

               const products = savedCart
                    ? JSON.parse(savedCart)
                    : [];

               return Array.isArray(products) ? products : [];
          } catch {
               return [];
          }
     });
     // Salvar carrinho no LocalStorage
     useEffect(() => {
          try {
               localStorage.setItem(
                    "devburger:cartInfo",
                    JSON.stringify(cart)
               );
          } catch (error) {
               console.error("Erro ao salvar o carrinho:", error);
          }
     }, [cart]);

     // Adicionar produto ao carrinho
     function addToCart(product) {
          setCart((currentCart) => {
               const existingProduct = currentCart.find(
                    (item) => item.id === product.id
               );

               if (existingProduct) {
                    return currentCart.map((item) =>
                         item.id === product.id
                              ? { ...item, quantity: item.quantity + 1 }
                              : item
                    );
               }

               return [...currentCart, { ...product, quantity: 1 }];
          });
     }

     // Limpar carrinho
     function clearCart() {
          setCart([]);
     }

     // Excluir produto
     function deleteProduct(productId) {
          setCart((currentCart) =>
               currentCart.filter((item) => item.id !== productId)
          );
     }

     // Aumentar quantidade
     function increaseProduct(productId) {
          setCart((currentCart) =>
               currentCart.map((item) =>
                    item.id === productId
                         ? { ...item, quantity: item.quantity + 1 }
                         : item
               )
          );
     }

     // Diminuir quantidade
     function decreaseProduct(productId) {
          setCart((currentCart) =>
               currentCart
                    .map((item) =>
                         item.id === productId
                              ? { ...item, quantity: item.quantity - 1 }
                              : item
                    )
                    .filter((item) => item.quantity > 0)
          );
     }

     return {
          cart,
          addToCart,
          clearCart,
          deleteProduct,
          increaseProduct,
          decreaseProduct,
     };
}