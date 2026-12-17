import {auth} from "./config";
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";

const googleProvider = new GoogleAuthProvider();

// Login Google
const loginGoogle = async() => {
    try{
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;
        alert(`Welcome ${user.displayName}`);
    } catch(error){
        alert(error.message)
        console.error('Login gagal:', error.message);
        throw error;
    }
}

// Logout Google
const logOutGoogle = async() => {
    return signOut(auth);
}

// Memantau Status Login
const observeAuth = (callback) => {
    return onAuthStateChanged(auth, callback);
}

export {loginGoogle, logOutGoogle, observeAuth};
