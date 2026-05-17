/**
 * firebase-config.js  —  SmartAttend v5
 * ════════════════════════════════════════════════════════════════════
 *  මෙම ගොනුව teacher.html සහ admin.html SAME folder හි තැබිය යුතුය.
 *  Firebase Console වෙතින් ඔබේ config ලබාගෙන පහත replace කරන්න.
 *  Steps: firebase-setup-guide.txt ගොනුව බලන්න.
 * ════════════════════════════════════════════════════════════════════
 */

// ═══ ඔබේ Firebase Config මෙහි Replace කරන්න ═══
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDCUbQLtUUCVNBgWfVI8OumbGMmhcp0NY0",
  authDomain: "smartattend-b099d.firebaseapp.com",
  databaseURL: "https://smartattend-b099d-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "smartattend-b099d",
  storageBucket: "smartattend-b099d.firebasestorage.app",
  messagingSenderId: "486190153468",
  appId: "1:486190153468:web:83517ef7d83ced0cb4a179",
};
// ════════════════════════════════════════════════

// NOTE: මෙම ගොනුව standalone reference සඳහා පමණි.
// Firebase SDK code teacher.html සහ admin.html තුළ embedded ලෙස ඇත.
// ඔබට කළ යුත්තේ teacher.html සහ admin.html දෙකෙහි FB_CONFIG block
// replace කිරීම පමණි — firebase-setup-guide.txt බලන්න.
