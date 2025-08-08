import React, { useMemo } from 'react'
import { createContext,useContext,useState,useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase/firebaseConfig'
import Spinner from "react-spinner-material";

const AuthContext = createContext();//context for auth

// custom hook to use the Authcontext 
const useAuth =() =>{
    return useContext(AuthContext);
}
function AuthProvider({children}) {
    const [error,setError] = useState();
    const [loading,setLoading] = useState(true);
    const [currentUser,setCurrentUser] = useState();
    useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        if(user && user.emailVerified){
          setCurrentUser(user);
        }else{
          setCurrentUser(null)
        }
        setLoading(false);
      });
      return  unsubscribe;
    }, []);

    const value = useMemo(()=>({ currentUser,loading }),[currentUser,loading])
    
    if (loading) return (
       <>
         <div className="loading">Authentication In Progress...</div>
         <Spinner radius={120} color={"#333"} stroke={5} visible={true} className='loader'/>
       </>
      );
      return (
        <AuthContext.Provider value={value}>
          {!loading && children}
        </AuthContext.Provider>
      );
}

export {useAuth,AuthProvider};