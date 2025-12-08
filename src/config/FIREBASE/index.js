import firebase from "firebase/compat/app"; import "firebase/compat/auth"; import "firebase/compat/firestore"; import "firebase/compat/database";

firebase.initializeApp({ apiKey: "AIzaSyDCVTqPWdmsYQV4u_dmi8_lfOFuFw0dsJc", 
    authDomain: "instalasidansetup-firebase.firebaseapp.com", 
    databaseURL: "https://instalasidansetup-firebase-default-rtdb.asia-southeast1.firebasedatabase.app", 
    projectId: "instalasidansetup-firebase", 
    storageBucket: "instalasidansetup-firebase.firebasestorage.app", 
    messagingSenderId: "635094990764", 
    appId: "1:635094990764:web:0ae583e2daf5d5d3be0409" });

const FIREBASE = firebase;

export default FIREBASE; 
