import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import React, { createContext } from 'react';
import { auth } from '../../firebase/firebase.init';
export const AuthContext = createContext()

const AuthProvider = ({ children }) => {

    const provider = new GoogleAuthProvider();


    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }


    const signIn = () => {
        return signInWithEmailAndPassword(auth, email, password)
    }

    const signInGoogle= ()=>{
        return signInWithPopup(auth, provider)
    }

    

    


    const authInfo = {
        createUser,
        signIn,
        signInGoogle

    }
    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;