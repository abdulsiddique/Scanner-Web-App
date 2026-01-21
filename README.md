📄 Document Scanner Web App (CamScanner-Style)
Overview

This project is a client-side document scanner web application built as a full-stack intern assignment.
The goal was to design a small but realistic system that mimics the core behavior of apps like CamScanner — detecting documents in images or PDFs and correcting perspective automatically.

Instead of relying on paid or closed-source APIs, the application focuses on open-source computer vision, clean UI, and secure per-user data handling.

✨ Key Features
🔐 Authentication

Email/password authentication using Firebase Auth

Each user has isolated access to their own scan history

📤 Upload Support

Image formats: PNG, JPG, JPEG

PDF support: first page is extracted and processed

Drag-and-drop upload

Multiple files handled using a queue (processed one by one)

📄 Auto-Crop & Perspective Correction

Detects the dominant document-like region

Approximates a rectangular contour

Applies perspective correction using OpenCV.js

Produces a tight, rectangular output similar to mobile scanner apps

Graceful fallback if detection fails

👀 Before / After Preview

Side-by-side comparison of:

Original image

Cropped & corrected output

Client-side preview before download

💾 Persistence (Metadata)

Scan sessions are stored in Firestore

Stored fields include:

userId

filename

timestamp

processing status

auto-crop success flag

Images themselves remain on the client device

🗂 Scan History (Gallery)

Lists all previous scans for the logged-in user

Sorted by most recent first

Helps users track and verify previous processing sessions

🧠 How the Auto-Crop Works (High-Level)

Load image (or first PDF page) into an HTML canvas

Convert image to grayscale

Detect edges using Canny edge detection

Find contours and sort them by area

Identify the largest quadrilateral contour

Apply perspective correction (warp)

Output a rectangular, tightly-cropped image

If no strong quadrilateral is found, the system falls back to the original image to avoid failure.

🏗 Architecture & Data Flow
User (Browser)
   │
   ├── Upload Image / PDF
   │
   ├── OpenCV.js (Client-Side)
   │     └── Edge detection & perspective correction
   │
   ├── Before / After Preview
   │
   ├── Download Cropped Image
   │
   └── Firebase
         ├── Authentication
         └── Firestore (scan metadata)

Why Client-Side Processing?

No dependency on paid APIs

Lower latency

Better privacy (images never leave the user’s device)

Avoids cloud storage billing requirements

🔐 Security Considerations

Firebase Authentication ensures only signed-in users can access features

Firestore rules restrict data access by userId

Each scan record belongs strictly to one authenticated user

🧰 Tech Stack
Frontend

React (Vite)

OpenCV.js

pdf.js (pdfjs-dist)

Vanilla CSS (custom layout & components)

Backend / Platform

Firebase Authentication

Firebase Firestore

Firebase Hosting

All libraries used are open-source.

📦 Setup Instructions
1️⃣ Clone Repository
git clone https://github.com/your-username/document-scanner.git
cd document-scanner

2️⃣ Install Dependencies
npm install

3️⃣ Firebase Configuration

Create src/firebase.js:

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

4️⃣ Run Locally
npm run dev

⚖️ Design Decisions & Trade-Offs
Client-Side Image Processing

Chosen to avoid paid APIs and improve privacy

Reduces backend complexity

Makes the app easier to deploy and scale

Metadata-Only Persistence

Firestore stores scan metadata instead of image files

Images are immediately downloadable by the user

Keeps costs low while still demonstrating persistence

Single-Document Detection

The current implementation focuses on detecting the most prominent document

Multi-document detection is intentionally left as a future improvement

🚧 Possible Future Improvements

Multi-document detection (multiple contours)

Manual crop adjustment UI

Zoom and pan on preview images

Unit tests for geometry and contour utilities

Optional backend processing using Cloud Functions

📊 Requirement Coverage
Requirement	Status
Auth	✅
Image upload	✅
PDF first page support	✅
Auto-crop & perspective correction	✅
Before / after preview	✅
Persistence	✅ (metadata)
Per-user gallery	✅
Fail-safe behavior	✅
Bonus features	Partial
👨‍💻 Author

Abdul Ghani
B.Tech (CSE)
Full-Stack Developer

GitHub: https://github.com/abdulsiddique

✅ Final Notes

This project demonstrates:

Practical use of computer vision in the browser

Clean React component structure

Secure Firebase integration

Thoughtful trade-offs under real-world constraints

The focus was on clarity, robustness, and real engineering decisions, not just feature checklists.