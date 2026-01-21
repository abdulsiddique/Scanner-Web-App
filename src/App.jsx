import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Gallery from "./pages/Gallery";
import UploadPanel from "./components/Uploadpanel.jsx";

import "./styles/layout.css";

/*
  Application shell responsible for:
  - authentication state
  - layout structure
  - feature composition
*/
export default function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    return onAuthStateChanged(auth, setCurrentUser);
  }, []);

  if (!currentUser) {
    return (
      <>
        <Login />
        <Signup />
      </>
    );
  }

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <div className="app-header">
          <h3>Welcome {currentUser.email}</h3>
          <button onClick={() => signOut(auth)}>Logout</button>
        </div>

        <div className="card">
          <UploadPanel />
        </div>

        <div className="card">
          <Gallery />
        </div>
      </div>
    </div>
  );
}
