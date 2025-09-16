import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// https://firebase.google.com/docs/web/setup#available-libraries

const firebaseConfig = {
  apiKey: "AIzaSyDlBR0OJ9jYLBvoow_UVoiPyvbg7V66gCU",
  authDomain: "learning-a6275.firebaseapp.com",
  projectId: "learning-a6275",
  storageBucket: "learning-a6275.firebasestorage.app",
  messagingSenderId: "943797940089",
  appId: "1:943797940089:web:dbc8f5676ce1a17e18c9a8",
  measurementId: "G-JRQRS1K1CZ"
};


export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
const analytics = getAnalytics(app);