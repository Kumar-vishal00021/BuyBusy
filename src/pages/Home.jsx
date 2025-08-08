import React, { createContext, useState ,useEffect, useRef} from "react";
import Products from "../components/Products";
import styles from "../styles/home.module.css";
import { db } from "../firebase/firebaseConfig";
import { addDoc, collection, doc, getDocs } from "firebase/firestore";
import { productContext } from "../context/ProductContext";
export default function Home() {
  // const categories = ['Clothes','Septia','Furniture','Shoes','Miscellaneous',"sports-accessories"];
  const categories = [];
  const [price, setPrice] = useState(150000);
  const [selectedCategory,setSelectedCategory] = useState([]);
  const [searchQuery,setSearchQuery] = useState('');

  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [error,setError] = useState(null);

  const productCollection = collection(db, "products");

  //just for fetch product data from api  and store in firebase only once
  // const productAPI = 'https://dummyjson.com/products?limit=200'
  // const productAPI = 'https://api.escuelajs.co/api/v1/products'

  // async function apiData(){
  //   const res = await fetch(productAPI);
  //       const data = await res.json();
  //       console.log(data)
        // const productCollection = collection(db, "products");

    // for (const product of data.products) {
    //   await addDoc(productCollection, {
    //     title: product.title,
    //     price: product.price,
    //     description: product.description,
    //     image: product.images?.[0] || "",
    //     category: product.category || "uncategorized",
    //   });} 
  //     c.current++
  //     console.log(c);
  // }
  //   apiData()
  
  useEffect(() => {
    async function fetchData() {
      try {
        const data =await getDocs(productCollection);
        const products = data.docs.map((doc)=>({id:doc.id,...doc.data()}))
        // console.log(products)
        setProducts(products);
      } catch(err) {
        setLoading(false);
        setError('Error While fetching the data !')
      }finally{
        setLoading(false);
      }
    }
    fetchData();
  }, []);

 function setCategory(){
  products.map((product)=>{
    if(!categories.includes(product.category)){
      categories.push(product.category);
    }
  })
 }
 setCategory();
  // handle the filtered product 
  useEffect(()=>{
    HandleFilterProduct();
  },[searchQuery, price, selectedCategory,products])

  // check and uncheck handler for category and set the selected category
  const handelSelectedCategory =(category)=>{
    setSelectedCategory((prev)=>{
      return prev.includes(category) ? prev.filter(c => c!== category) : [...prev,category]
    })
  }

  // search query handler to search product based on name 
  const HandleSearchQuery = (e) =>{
    setSearchQuery(e.target.value);
  }
  
  // set price based on slider 
  const HandlePrice = (e) =>{
    setPrice(e.target.value);
  }

  // filter the product based on the filter applied 
const HandleFilterProduct = () =>{
  const filteredProduct = products.filter((product)=>{
    const matchCategory = selectedCategory.includes(product.category) || selectedCategory.length == 0

    const matchPrice = product.price <= price;
    const matchName = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchPrice && matchName
  })
  setFilteredProducts(filteredProduct);
}
  return (
    <div className={styles.homeContainer}>
      <header className={styles.header}>
        <input
          type="text"
          placeholder="Search By Name"
          className={styles.searchBar}
          onChange={(e)=>HandleSearchQuery(e)}
        />
      </header>
      <aside className={styles.filter}>
        <div>
          <h3>Filter</h3>
          <p>Price:{price}</p>
          <input
            type="range"
            min="0"
            max="150000"
            value={price}
            onChange={(e) => HandlePrice(e)}
          />
        </div>
        <div className={styles.filterCategory}>
          <h3>Category</h3>
          {categories.map((c)=>{
            return(
              <label htmlFor={c} key={c}>
                <input 
                   id={c}
                   type="checkbox" 
                   value={c}
                   checked = {selectedCategory.includes(c)}
                   onChange={()=>handelSelectedCategory(c)}
                  /> 
                   {c}
              </label>
          )
          })}
        </div>
      </aside>
      <div className={styles.products}>
        <productContext.Provider value={{products:filteredProducts,loading,error}}>
           <Products />
        </productContext.Provider>
      </div>
    </div>
  );
}
