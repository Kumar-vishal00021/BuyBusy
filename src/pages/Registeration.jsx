import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  createUserWithEmailAndPassword,
  deleteUser,
  sendEmailVerification,
  signOut,
} from "firebase/auth";
import { auth, db } from "../firebase/firebaseConfig";
import { doc, setDoc } from "firebase/firestore";
import styles from "../styles/Register.module.css"; 

export default function Registeration() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const intervalRef = useRef(null);
  const userRef = useRef(null);
  const navigate = useNavigate();
  const [emailVerificationPopUp, setEmailVerificationPopUp] = useState(false);

  const handleEmailAndPasswordRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const userCredentials = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredentials.user;
      userRef.current = user;
      user.displayName = name;

      await sendEmailVerification(user);
      console.log("Verification email sent to ", email);
      setEmailVerificationPopUp(true);
      await signOut(auth);
      console.log('Poll Started');
      // ✅ Poll every 3 seconds to check if verified
      intervalRef.current = setInterval(async () => {
        await user.reload();
        if (user.emailVerified) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;

          await setDoc(doc(db, "users", user.uid), {
            name: name,
            email: email,
            createdAt: new Date(),
          });

          toast.success("User verified and Redirected to Login Page");
          setEmailVerificationPopUp(false);
          setLoading(false);
          navigate("/signin");
        }
        console.log('Verification Status',user.emailVerified);
      }, 3000);
    } catch (err) {
      toast.error("User Creation failed!");
      setError(err.message);
      setLoading(false);
      if (userRef.current) await cleanUp(userRef.current);
    }
  };

  // Remove partially created user on failure
  const cleanUp = async (user) => {
    try {
      await deleteUser(user);
    } catch (err) {
      console.warn("Failed to delete user:", err.message);
    }

    setEmailVerificationPopUp(false);
    await signOut(auth);
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className={styles.container}>
      <h1>Sign Up</h1>
      {error && <div className={styles.error}>{error}</div>}
      {loading && <div className={styles.loading}>Sign Up In Progress...</div>}
      
      <form onSubmit={handleEmailAndPasswordRegister}>
        <input
          type="text"
          placeholder="Enter Your Name..."
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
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
        <button type="submit" disabled={loading}>
          Sign Up
        </button>
      </form>

      <p>
        Already have an account? <Link to="/signin">Sign In</Link>
      </p>

      {emailVerificationPopUp && (
        <div className={styles.popUp}>
          Verification link sent to:{" "}
          <a
            href="https://mail.google.com/mail/u/0/#inbox"
            target="_blank"
            rel="noopener noreferrer"
          >
            {email}
          </a>
          .<br />
          Click the verification link in your inbox. This popup will close
          automatically after verification.
        </div>
      )}
    </div>
  );
}
