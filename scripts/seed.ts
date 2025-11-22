/**
 * To run this script:
 * 1. Set up a service account for your Firebase project if you haven't already.
 *    - Go to Firebase Console > Project Settings > Service accounts.
 *    - Click "Generate new private key" and save the JSON file.
 * 2. Set the GOOGLE_APPLICATION_CREDENTIALS environment variable to the path of this key file.
 *    - Example (in your terminal):
 *      export GOOGLE_APPLICATION_CREDENTIALS="/path/to/your/service-account-file.json"
 * 3. Make sure you have the correct `projectId` in your `src/firebase/config.ts` file.
 * 4. Run the script from your project root:
 *    npm run db:seed
 */
import admin from 'firebase-admin';
import { getFirestore } from 'firebase-admin/firestore';
import seedData from './seed-data.json';
import { firebaseConfig } from '../src/firebase/config';

// Initialize the Firebase Admin SDK
admin.initializeApp({
  projectId: firebaseConfig.projectId,
});

const db = getFirestore();

async function seedDatabase() {
  console.log('Starting to seed database...');

  const templatesCollection = db.collection('templates');

  // Use a batch to write all documents at once for efficiency.
  const batch = db.batch();

  for (const template of seedData) {
    // The `id` from the JSON file will be the document ID in Firestore.
    const docRef = templatesCollection.doc(template.id);
    const data = {
      ...template,
      createdAt: admin.firestore.FieldValue.serverTimestamp(), // Add a server timestamp
    };
    delete (data as any).id; // Remove the id field from the data itself
    batch.set(docRef, data);
    console.log(`- Queued template: ${template.name}`);
  }

  try {
    await batch.commit();
    console.log('\n✅ Successfully seeded the database with all templates!');
  } catch (error) {
    console.error('❌ Error committing batch:', error);
    process.exit(1);
  }
}

seedDatabase().then(() => {
  console.log('Seeding complete. Exiting script.');
  process.exit(0);
});
