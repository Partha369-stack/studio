import admin from "firebase-admin";

if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
      databaseURL: "https://studio-8053763752-7fcc7-default-rtdb.asia-southeast1.firebasedatabase.app",
    });
  } catch (error) {
    console.error("Firebase admin initialization error", error);
  }
}

export const db = admin.database();
export const adminDB = admin.firestore();
export { admin };
