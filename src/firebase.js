import { initializeApp } from "firebase/app";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
} from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyCRL6RNNky1_eZG793HxBfXJMttPJ7O300",
  authDomain: "newproject-19053.firebaseapp.com",
  projectId: "newproject-19053",
  storageBucket: "newproject-19053.firebasestorage.app",
  messagingSenderId: "871779610922",
  appId: "1:871779610922:web:d45b1305d83080fbe1ee53"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const loginWithGoogle = () => signInWithPopup(auth, provider);
export const logout = () => signOut(auth);