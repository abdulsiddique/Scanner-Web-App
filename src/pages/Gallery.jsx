import { useEffect, useState } from "react";
import { collection, query, where, orderBy, onSnapshot } from "firebase/firestore";
import { auth, db } from "../firebase";

/*
  Displays previous scan sessions
  for the authenticated user.
*/
export default function Gallery() {
  const [scanHistory, setScanHistory] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "uploads"),
      where("userId", "==", auth.currentUser.uid),
      orderBy("createdAt", "desc")
    );

    return onSnapshot(q, (snap) => {
      setScanHistory(
        snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      );
    });
  }, []);

  return (
    <>
      <h2>Scan History</h2>
      {scanHistory.map((scan) => (
        <div key={scan.id} className="card">
          <p><strong>{scan.filename}</strong></p>
          <p>Status: {scan.status}</p>
          <p>Auto-crop: {scan.autoCrop ? "Yes" : "No"}</p>
        </div>
      ))}
    </>
  );
}
