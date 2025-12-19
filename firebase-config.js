// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCE89kr3B0DCOo3Mi9jBxDpiYCAopz5cck",
  authDomain: "luckymodspanel.firebaseapp.com",
  databaseURL: "https://luckymodspanel-default-rtdb.firebaseio.com",
  projectId: "luckymodspanel",
  storageBucket: "luckymodspanel.firebasestorage.app",
  messagingSenderId: "312518588054",
  appId: "1:312518588054:web:8d3b6b72dbaeb10ac1f4b7",
  measurementId: "G-8KZ5XS3X2D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };