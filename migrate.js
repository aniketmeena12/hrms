import { MongoClient } from "mongodb";
import admin from "firebase-admin";
import fs from "fs";
import dotenv from "dotenv";

// Load environment variables if you use them
dotenv.config();

// ================= CONFIG =================
const MONGO_URI = "mongodb+srv://mathurkushagra163_db_user:ElTitz0clXuFXUeu@cluster0.1c2z3gd.mongodb.net/?appName=Cluster0";
const DB_NAME = "hr_database";
const COLLECTION = "employee_history";
const TEMP_PASSWORD = "Temp@123";
// =========================================

// Initialize Firebase Admin (Full Access)
const serviceAccount = JSON.parse(fs.readFileSync("./firebaseServiceAccount.json", "utf8"));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const firestore = admin.firestore();
const auth = admin.auth();

async function migrate() {
  const client = new MongoClient(MONGO_URI);
  
  try {
    await client.connect();
    console.log("Connected to MongoDB...");

    const mongoDB = client.db(DB_NAME);
    const collection = mongoDB.collection(COLLECTION);
    const cursor = collection.find({});

    const empUidMap = new Map(); // Local cache to avoid redundant API calls

    for await (const doc of cursor) {
      const { emp_id, name, dept, text, embedding, source_type } = doc;
      if (!emp_id) continue;

      let uid;

      // 1. Get or Create Firebase Auth User
      if (!empUidMap.has(emp_id)) {
        const email = `${emp_id.toLowerCase()}@company.com`;
        try {
          // Check if user already exists
          const existingUser = await auth.getUserByEmail(email);
          uid = existingUser.uid;
        } catch (error) {
          // Create new user if not found
          const newUser = await auth.createUser({
            email,
            password: TEMP_PASSWORD,
            displayName: name,
          });
          uid = newUser.uid;
        }
        empUidMap.set(emp_id, uid);

        // 2. Save/Update Employee Metadata in Firestore
        await firestore.collection("employees").doc(emp_id).set({
          emp_id,
          name,
          dept,
          firebase_uid: uid,
          updated_at: admin.firestore.FieldValue.serverTimestamp(),
        }, { merge: true });
      } else {
        uid = empUidMap.get(emp_id);
      }

      // 3. Add History Entry to Firestore
      await firestore.collection("employee_summaries").add({
        emp_id,
        text,
        embedding, // Note: Firestore supports arrays, but check size limits for large vectors
        source_type,
        created_at: admin.firestore.FieldValue.serverTimestamp(),
      });

      console.log(`✅ Migrated record for: ${name} (${emp_id})`);
    }

    console.log("\n🎉 Migration completed successfully!");
  } catch (err) {
    console.error("❌ Migration failed:", err);
  } finally {
    await client.close();
  }
}

migrate();