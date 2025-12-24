
import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue, set, get } from "firebase/database";

/**
 * PASTE KODE DARI FIREBASE CONSOLE DI SINI
 * 
 * Buka Firebase Console -> Project Settings -> Scroll ke bawah (Your Apps)
 * Salin isi dari const firebaseConfig = { ... }
 */
const firebaseConfig = {
  // Biarkan apiKey menggunakan process.env.API_KEY agar aman
  apiKey: process.env.API_KEY, 
  
  // GANTI nilai di bawah ini dengan milik Anda:
  authDomain: "smpn3-pacet-jurnal-c390c.firebaseapp.com",
  databaseURL: "https://smpn3-pacet-jurnal-c390c-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "smpn3-pacet-jurnal-c390c",
  storageBucket: "smpn3-pacet-jurnal-c390c.firebasestorage.app",
  messagingSenderId: "1066666293990", // Masukkan Sender ID Anda
  appId: "1:1066666293990:web:9f7ddbd5afd7923e22d927" // Masukkan App ID Anda
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export const firebaseService = {
  /**
   * Menyimpan data ke Firebase secara permanen.
   * Key biasanya berupa 'teacherData', 'scheduleMap', dll.
   */
  saveData: async (key: string, data: any) => {
    try {
      // Data disimpan di bawah folder 'v3' untuk versioning
      await set(ref(db, `v3/${key}`), data);
      return true;
    } catch (error) {
      console.error("Firebase Save Error:", error);
      return false;
    }
  },

  /**
   * Fungsi paling penting: Subscribe Real-time.
   * Begitu data di Firebase berubah, fungsi callback akan dipanggil otomatis
   * untuk memperbarui tampilan di semua laptop/HP yang sedang membuka app.
   */
  subscribe: (key: string, callback: (data: any) => void) => {
    const dataRef = ref(db, `v3/${key}`);
    return onValue(dataRef, (snapshot) => {
      const data = snapshot.val();
      if (data !== null) {
        callback(data);
      }
    });
  },

  /**
   * Mengambil data satu kali (biasanya saat startup).
   */
  getOnce: async (key: string) => {
    const snapshot = await get(ref(db, `v3/${key}`));
    return snapshot.exists() ? snapshot.val() : null;
  }
};
