import firebase from '@react-native-firebase/app';
import '@react-native-firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB0oOYIbRtSSEf9RnzZqVrOoIiHIlY26q8",
  authDomain: "echo-98197.firebaseapp.com",
  projectId: "echo-98197",
  storageBucket: "echo-98197.firebasestorage.app",
  messagingSenderId: "963108199403",
  appId: "1:963108199403:web:6c11ca940bc13a518cd7ae",
  measurementId: "G-S6V94DV751"
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export const auth = firebase.auth();
