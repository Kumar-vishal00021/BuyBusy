import React, { useState } from "react";
import styles from '../styles/productCard.module.css'
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

export default function ProductCard({ products }) {
  const [loadingProductId, setLoadingProductId] = useState(false);
  const {error,carts,addCart,getCarts} = useCart();
  const [loading,setLoading]= useState(false);
  const {currentUser} = useAuth()

  const navigate = useNavigate();
  const handleAddToCart =async (product) => {
    if (loadingProductId === product.id) {
      return;
    }
    if (!currentUser){
      toast.warning("You must sign in first");
      navigate('/signin');
      return;
    };
    setLoadingProductId(product.id);
    setLoading(true)
    await addCart(currentUser.uid, product);
    setLoadingProductId(null);
    setLoading(false)
    toast.success('Product Added In to cart')
  };
  return (
    <div className={styles.cardContainer}>
      {loading && <div className="loading">Proccessing...</div>}
      {products.map((product) => (
        <div key={product.id} className={styles.card}>
          <div className={styles.cardImage}>
            <img src={product.image} alt={product.title} />
          </div>
          <div className={styles.cardDetails}>
            <h4>{product.title}</h4>
            <p>${product.price.toFixed(0)}</p>
            <button
              disabled={loadingProductId === product.id}
              type="button"
              className={styles.btn}
              onClick={() => handleAddToCart(product)}
            >
              {loadingProductId === product.id ? "Adding…" : "Add to Cart"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
  
}