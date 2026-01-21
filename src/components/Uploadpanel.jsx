import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";

import { detectAndWarpDocument } from "../utils/documentDetector.js";
import { renderPdfToCanvas } from "../utils/pdfRenderer.js";

import "../styles/upload.css";

/*
  UploadPanel:
  - Handles file intake
  - Runs scanning pipeline
  - Displays before/after preview
*/
export default function UploadPanel() {
  const [scanQueue, setScanQueue] = useState([]);
  const [activeFile, setActiveFile] = useState(null);
  const [outputImage, setOutputImage] = useState(null);
  const [isBusy, setIsBusy] = useState(false);

  const enqueueScanFiles = (files) => {
    setScanQueue((prev) => [...prev, ...Array.from(files)]);
  };

  const runDocumentScan = async () => {
    if (isBusy || scanQueue.length === 0) return;

    const file = scanQueue[0];
    setActiveFile(file);
    setIsBusy(true);

    try {
      const sourceCanvas =
        file.type === "application/pdf"
          ? await renderPdfToCanvas(file)
          : await loadImageIntoCanvas(file);

      const warped = detectAndWarpDocument(sourceCanvas);
      const outputCanvas = document.createElement("canvas");

      let autoCropApplied = true;

      if (warped) {
        cv.imshow(outputCanvas, warped);
      } else {
        autoCropApplied = false;
        outputCanvas.width = sourceCanvas.width;
        outputCanvas.height = sourceCanvas.height;
        outputCanvas.getContext("2d").drawImage(sourceCanvas, 0, 0);
      }

      const finalImage = outputCanvas.toDataURL("image/png");
      setOutputImage(finalImage);

      await addDoc(collection(db, "uploads"), {
        userId: auth.currentUser.uid,
        filename: file.name,
        autoCrop: autoCropApplied,
        status: "processed",
        createdAt: serverTimestamp(),
      });
    } catch {
      alert("Scan failed");
    }

    setScanQueue((prev) => prev.slice(1));
    setIsBusy(false);
  };

  return (
    <div className="upload-section">
      <h2>Scan Documents</h2>

      <div
        className="drop-zone"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          enqueueScanFiles(e.dataTransfer.files);
        }}
      >
        Drag & drop images or PDFs here
      </div>

      <div className="upload-actions">
        <input
          type="file"
          multiple
          accept="image/*,application/pdf"
          onChange={(e) => enqueueScanFiles(e.target.files)}
        />

        <button onClick={runDocumentScan} disabled={isBusy}>
          {isBusy ? "Scanning..." : "Process Next"}
        </button>

        <span>Queue: {scanQueue.length}</span>
      </div>

      {outputImage && activeFile && (
        <>
          <div className="preview-wrapper">
            <div className="preview-grid">
              <div className="preview-box">
                <h4>Original</h4>
                <img src={URL.createObjectURL(activeFile)} />
              </div>

              <div className="preview-box">
                <h4>Scanned</h4>
                <img src={outputImage} />
              </div>
            </div>
          </div>

          <div className="download-btn">
            <a href={outputImage} download="scanned.png">
              <button>Download</button>
            </a>
          </div>
        </>
      )}
    </div>
  );
}

function loadImageIntoCanvas(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext("2d").drawImage(img, 0, 0);
      resolve(canvas);
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}
