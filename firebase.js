import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";
import "firebase/compat/storage";

// COLAR AQUI A STRING DE CONEXÃO
const firebaseConfig = {
    apiKey: "AIzaSyAzGYxzEntrn8pWaCwJvSSiD8PnqQvj7z8",
    authDomain: "joaber7-4fca0.firebaseapp.com",
    projectId: "joaber7-4fca0",
    storageBucket: "joaber7-4fca0.firebasestorage.app",
    messagingSenderId: "44772564225",
    appId: "1:44772564225:web:e2eecdda429cfddb0b0f00"
};
  
  
// INICIALIZAR O FIREBASE
let app;
if (firebase.apps.length == 0) {
    app = firebase.initializeApp(firebaseConfig);
} else {
    app = firebase.app();
}

const auth = firebase.auth();
const firestore = firebase.firestore();
const storage = firebase.storage();
export { auth, firestore, storage };