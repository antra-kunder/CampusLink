const firebaseConfig = {
  apiKey: "AIzaSyBHUp4_RVMVb1AV9M4InkJlrXTJVJR6_6o",
  authDomain: "campuslink-463d3.firebaseapp.com",
  projectId: "campuslink-463d3",
  storageBucket: "campuslink-463d3.appspot.com",
  messagingSenderId: "795089304248",
  appId: "1:795089304248:web:5bdc8e05f8fcb001bcd24d"
};

firebase.initializeApp(firebaseConfig);

// GLOBAL DB (important)
window.db = firebase.firestore();