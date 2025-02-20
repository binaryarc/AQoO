import { FirebaseApp, getApp, getApps, initializeApp } from "firebase/app";

import { FirebaseOptions } from "firebase/app";

// Firebase 설정 객체 타입 지정
const firebaseConfig: FirebaseOptions = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "aqoo-6ff04.firebaseapp.com",
  projectId: "aqoo-6ff04",
  storageBucket: "aqoo-6ff04.firebasestorage.app",
  messagingSenderId: "YOUR_FIREBASE_SENDER_ID",
  appId: "YOUR_FIREBASE_APP_ID",
  measurementId: "G-9WT1MZZREY",
};

// 중복 초기화 방지 (중요)
const app: FirebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

// console.log("✅ Firebase 앱 초기화 완료:", app);

export { app };
