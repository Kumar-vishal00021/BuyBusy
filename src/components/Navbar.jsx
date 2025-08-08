import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import styles from "../styles/Navbar.module.css";
import home from "../assets/Home.png";
import cart from "../assets/cart.png";
import login from "../assets/login.png";
import logout from "../assets/logout.png";
import orders from "../assets/orders.png";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
export default function Navbar() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

//  logout from app and firebase
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/signin");
    } catch (error) {
      console.error("Logout error:", error);
      alert("Failed to log out: " + error.message);
    }
  };

  return (
    <nav className={styles.navMenu}>
      <h1>Busy Buy</h1>
      <div className={styles.navLinks}>
        <NavLink to="/" className={styles.navLinksItem}>
          <img src={home} alt="home" className={styles.iconStyle} />
          <span>Home</span>
        </NavLink>

        {/* if the user is already loged in the this is visible to them  */}
        {currentUser && (
          <>
            <NavLink to="/order" className={styles.navLinksItem}>
              <img src={orders} alt="orders" className={styles.iconStyle} />
              <span>Order</span>
            </NavLink>
            <NavLink to="/cart" className={styles.navLinksItem}>
              <img src={cart} alt="cart" className={styles.iconStyle} />
              <span>Cart</span>
            </NavLink>
          </>
        )}

        {/* if the user not loged in then show login ,logout otherwise */}
        {!currentUser ? (
            //if not loged in
          <>
            <NavLink to="/signin" className={styles.navLinksItem}>
              <img src={login} alt="login" className={styles.iconStyle} />
              <span>Signin</span>
            </NavLink>
          </>
        ) : (
            // if loged in 
          <>
            <NavLink className={styles.navLinksItem} onClick={handleLogout}>
              <img src={logout} alt="logout" className={styles.iconStyle} />
              <span>Log Out</span>
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
