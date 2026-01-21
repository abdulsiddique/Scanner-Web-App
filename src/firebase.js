import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

/*
  Firebase client setup:
  - Auth → per-user access control
  - Firestore → scan session metadata
  - All image processing is client-side
*/
const firebaseConfig = {
  apiKey: "AIzaSyAGvq4IRJmTJcOb6bA1IJPM_DRzgP6MH_4",
  authDomain: "doc-scanner-5fa79.firebaseapp.com",
  projectId: "doc-scanner-5fa79",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
