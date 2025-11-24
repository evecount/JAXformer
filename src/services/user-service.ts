'use client';
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
  type Firestore,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export type UserProfile = {
  id: string;
  email: string | null;
  displayName: string | null;
  createdAt: any; // serverTimestamp
};

/**
 * Checks for a user document in Firestore and creates it if it doesn't exist.
 * This function is designed to be called after a user signs in.
 * It's non-blocking and uses `.catch()` for error handling.
 * @param db The Firestore instance.
 * @param user The authenticated user object from Firebase Auth.
 */
export function getOrCreateUser(db: Firestore, user: User) {
  const userRef = doc(db, 'users', user.uid);

  getDoc(userRef)
    .then((docSnap) => {
      if (!docSnap.exists()) {
        // Document doesn't exist, so create it.
        const newUserProfile: UserProfile = {
          id: user.uid,
          email: user.email,
          displayName: user.displayName,
          createdAt: serverTimestamp(),
        };

        // Use setDoc to create the new user document.
        setDoc(userRef, newUserProfile).catch((error) => {
          // Emit a permission error if creating the document fails.
          errorEmitter.emit(
            'permission-error',
            new FirestorePermissionError({
              path: userRef.path,
              operation: 'create',
              requestResourceData: newUserProfile,
            })
          );
        });
      }
      // If the document already exists, we do nothing.
    })
    .catch((error) => {
      // Emit a permission error if reading the document fails.
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: userRef.path,
          operation: 'get',
        })
      );
    });
}
