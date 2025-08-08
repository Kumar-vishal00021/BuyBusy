import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import { toast } from "react-toastify";
import styles from "../styles/Login.module.css";

export default function Login() {
  const [error, setError] = useState();
  const [loading, setloading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  async function handleEmailLogin(e) {
    e.preventDefault();
    setloading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success('User Logged in Successfully');
      navigate("/");
    } catch (err) {
      toast.error(err.message);
      setError(err.message);
    } finally {
      setloading(false);
    }
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Login</h1>
      {error && <div className={styles.error}>{error}</div>}
      {loading && <div className={styles.loading}>Signin In Progress...</div>}
      
      <form onSubmit={handleEmailLogin}>
        <input
          type="email"
          placeholder="Enter Your Email..."
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter Password..."
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className={styles.btn}>
          Sign In
        </button>
      </form>

      <Link to="/signup" className={styles.link}>
        or Sign Up Instead
      </Link>
    </div>
  );
}
