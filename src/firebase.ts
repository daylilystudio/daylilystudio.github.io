import { initializeApp } from "firebase/app";
import { getDatabase, type Database } from "firebase/database";

const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
const databaseURL = import.meta.env.VITE_FIREBASE_DATABASE_URL;

/** 沒有設定 .env（例如本機開發）時是 null，留言板會顯示「暫時無法載入」 */
export const db: Database | null = projectId && databaseURL
  ? getDatabase(initializeApp({
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: `${projectId}.firebaseapp.com`,
      databaseURL,
      projectId,
      storageBucket: `${projectId}.appspot.com`,
      messagingSenderId: "796343837277",
      appId: "1:796343837277:web:bd65cb8453db6266d923b4",
      measurementId: "G-SYNG02HPTX",
    }))
  : null;
