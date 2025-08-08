import React, { useEffect, useState } from "react";
import styles from "../styles/Cart.module.css";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { useOrder } from "../context/OrderContext";
import { collection, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";


export default function Cart() {
  const { error, carts, addCart, getCarts, removeCart ,increase,decrese} = useCart();
  const [totalPrice, setTotalPrice] = useState(0);
  const [loading, setLoading] = useState(false);
  const { currentUser } = useAuth();
  const { orders,addOrder } = useOrder();

  useEffect(() => {
    HandleTotalPrice();
  }, [carts, totalPrice]);


  async function handlePlaceOrder(){
    if (!currentUser) {
      toast.warning("You must sign in first");
      navigate("/signin");
      return;
    }
    try{
      setLoading(true);
      await addOrder();
      for (const item of carts) {
        await deleteDoc(doc(db,'users', currentUser.uid,'cart', item.id)); // you must store cart document ID
      }
      setLoading(false);
      toast.success("Order placed successfully!");
    }catch(err){
      console.log(err)
      setLoading(false);
      toast.error("Failed to place order.");
    }finally{
      setLoading(false);
    }
  }
  // calculate and set the total price
  function HandleTotalPrice() {
    setTotalPrice(
      carts.reduce((acc, curr) => acc + curr.price * curr.quantity, 0)
    );
  }
  // remove cart handler
  async function removeCartHandler(user, product) {
    if (!currentUser) {
      toast.warning("You must sign in first");
      navigate("/signin");
      return;
    }
    setLoading(true);
    await removeCart(user, product);
    setLoading(false);
    toast.success("Product Removed From cart");
  }
  async function quantityIncreasHandler(user, product) {
    await increase(user, product);
  }
  async function quantityDecreseHandler(user, product) {
    await decrese(user, product);
  }

  return (
    <div className={styles.cartContainer}>
      {loading && <div className="loading">In Progress...</div>}
      <aside className={styles.filter}>
        <div>
          <h3>Total Price:{totalPrice.toFixed(2)}</h3>
          <button className={styles.btn} onClick={handlePlaceOrder}>PURCHASE</button>
        </div>
      </aside>
      <div className={styles.products}>
      {carts.length === 0 ? (
        <h2>Cart is empty</h2>
      ):
      (
        <div className={styles.cardContainer}>
          {carts.map((product) => (
            <div key={product.id} className={styles.card}>
              <div className={styles.cardImage}>
                <img src={product.image} alt={product.title} />
              </div>
              <div className={styles.cardDetails}>
                <h4>{product.title}</h4>
                <div
                  style={{
                    display: "flex",
                    gap: "5px",
                    justifyContent: "space-between",
                    padding: "10px",
                    marginBottom: "10px",
                  }}
                >
                  <span>₹{(product.price * product.quantity).toFixed(2)}</span>
                  <span>
                    <button
                      onClick={() =>
                        quantityDecreseHandler(currentUser, product)
                      }
                    >
                      -
                    </button>
                    <span style={{ margin: "5px" }}>{product.quantity}</span>
                    <button
                      onClick={() =>
                        quantityIncreasHandler(currentUser, product)
                      }
                    >
                      +
                    </button>
                  </span>
                </div>
                <button
                  className={styles.removeBtn}
                  onClick={() => removeCartHandler(currentUser, product)}
                >
                  Remove From Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </div>
  );
}
