import { addDoc, collection, onSnapshot, serverTimestamp } from 'firebase/firestore';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext';
import { useCart } from './CartContext';
import { db } from '../firebase/firebaseConfig';
import { toast } from 'react-toastify';
import { redirect } from 'react-router-dom';

const OrderContext = createContext();

function useOrder(){
    return useContext(OrderContext);
}
function OrderContextProvider({children}) {
  const [loading,setLoading] = useState(false);
  const [orders,setOrders] = useState([]);
  const {currentUser} = useAuth();
  const {carts} = useCart();

  // to get the orders at time of component renders 
  useEffect(()=>{
    if (!currentUser) return; 
    setLoading(true);
    const orderRef = collection(db, 'users', currentUser.uid, 'order');
    const uns = onSnapshot(orderRef,snaps=>{
      setOrders(snaps.docs.map((doc)=>({id:doc.id,...doc.data()})))
      setLoading(false);
    },err =>{
      setError(err.name)
      setLoading(false);
    })
    return uns;
  },[currentUser])

  // to place the order 
  async function addOrder(){
    const orderRef = collection(db, 'users', currentUser.uid, 'order');
      await addDoc(orderRef,{
        createdAt:serverTimestamp(),
        items:carts,
      })
  }
  // prevent unneccessary re-render 
  const value = useMemo(()=>({orders,addOrder}),[addOrder,orders])

  return (
    <OrderContext.Provider value={value}>
      { children}
    </OrderContext.Provider>
  )
}
export {useOrder,OrderContextProvider}