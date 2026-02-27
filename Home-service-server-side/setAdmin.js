require('dotenv').config();  // env file read করার জন্য
const admin = require("firebase-admin");
const serviceAccount = require("./firebaseKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const setAdmin = async () => {
  const uid = process.env.FIREBASE_ADMIN_UID; // env থেকে UID নাও
  if (!uid) {
    console.error("❌ FIREBASE_ADMIN_UID is missing!");
    return;
  }

  await admin.auth().setCustomUserClaims(uid, { admin: true });
  console.log("✅ Admin role assigned to UID:", uid);
};

setAdmin();
