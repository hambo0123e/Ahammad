import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

// Your web app's Firebase configuration from user instructions
const firebaseConfig = {
  apiKey: "AIzaSyCBKUeeWg9fZDRkJf4naIMs36DtZTYAXLU",
  authDomain: "restaurant1-11e4c.firebaseapp.com",
  projectId: "restaurant1-11e4c",
  storageBucket: "restaurant1-11e4c.firebasestorage.app",
  messagingSenderId: "827793801983",
  appId: "1:827793801983:web:41ffebbdc33b28e1d502ca"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export const signInWithGoogle = () => signInWithPopup(auth, provider);
export const logout = () => signOut(auth);

export { app, auth };
