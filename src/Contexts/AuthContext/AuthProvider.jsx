import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { auth } from '../../firebase/firebase.init';
export const AuthContext = createContext()

const AuthProvider = ({ children }) => {

    const [loading, setLoading]= useState(true)
    const [user, setUser]= useState("")

    const provider = new GoogleAuthProvider();


    const createUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }


    const signIn = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    const signInGoogle= ()=>{
        setLoading(true)
        return signInWithPopup(auth, provider)
    }

    const logOut= ()=>{
        return signOut(auth)
    }

    useEffect(()=>{
        
        const unSubscribe= onAuthStateChanged(auth, currentUser=>{
            setUser(currentUser)
            setLoading(false)
        })

        return ()=>{
            unSubscribe()
        }

    },[])

    

    


    const authInfo = {
        createUser,
        signIn,
        signInGoogle,
        loading,
        user,
        logOut

    }
    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;