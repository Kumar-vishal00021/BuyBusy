import { collection, deleteDoc, doc, getDoc, getDocs, onSnapshot, setDoc } from "firebase/firestore";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { db } from "../firebase/firebaseConfig";
import { useAuth } from "./AuthContext";
import { toast } from "react-toastify";
const CartContext = createContext();

 // custom hook to use the Cart context 
function useCart(){
    return useContext(CartContext);
}

function CartProvider({ children }) {
  const [carts, setCarts] = useState([]);        //start as []
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const { currentUser }       = useAuth();

  // to load the products from firebase based on user profile
  useEffect(() => {
    if (!currentUser) return;
    setLoading(true);
    const cartRef = collection(db, 'users', currentUser.uid, 'cart');
    const unsub   = onSnapshot(cartRef, snapshot => {
      setCarts(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    }, err => {
      setError(err.message);
      setLoading(false);
    });
    return unsub;
  }, [currentUser]);


  // add to cart handler 
  const addCart = async (userId, product) => {
    setLoading(true);
    try {
      await setDoc(doc(db, 'users', userId, 'cart', product.id), { ...product, quantity: 1 });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  // remove the cart from user profile 
  async function removeCart(user,product){
  const docRef = doc(db,'users',user.uid,'cart',product.id);
  await deleteDoc(docRef);
  }

  // increse the quantity in cart 
  async function increase(user,product){
    const docRef = doc(db,'users',user.uid,'cart',product.id);
    await setDoc(docRef,{...product,quantity:product.quantity+1})
  }
  
  // decrese the quantity from cart 
  async function decrese(user,product){
    if(product.quantity <=1){
      toast.warn('quantity must be 1 at-least !')
      return;
    }
    const docRef = doc(db,'users',user.uid,'cart',product.id);
    await setDoc(docRef,{...product,quantity:product.quantity-1})
  }
  // to prevent unnecessary re-render
  const value = useMemo(() => ({
    carts,
    loading,
    error,
    addCart,
    removeCart,
    increase,
    decrese
  }), [carts, loading, error, addCart,removeCart,increase,decrese]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
export {useCart,CartProvider}

