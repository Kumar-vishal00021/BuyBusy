import React, { useContext, useEffect, useState } from "react";
import Spinner from "react-spinner-material";
import ProductCard from "./ProductCard";
import { productContext } from "../context/ProductContext";
import styles from '../styles/productCard.module.css'
export default function Products() {
  const {products,loading,error} = useContext(productContext)
  return (
    <>
      <p>Total Products : {products.length}</p>
      {loading ? (
        <Spinner radius={120} color={"#333"} stroke={5} visible={true} className='loader'/>
      ) : (
        <ProductCard products = {products}/>
      )}
      {error && <div className="error">{error}</div> }
    </>
  );
}
