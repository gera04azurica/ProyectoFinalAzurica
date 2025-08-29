import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCv-N5tSzAxOngH8fv20nO5yKABqoRcbV4",
  authDomain: "react-coder-azurica.firebaseapp.com",
  projectId: "react-coder-azurica",
  storageBucket: "react-coder-azurica.firebasestorage.app",
  messagingSenderId: "291900381687",
  appId: "1:291900381687:web:6a9d7fb2d9d5cc764af6f2",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export default app;
