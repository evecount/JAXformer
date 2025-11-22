'use client';
import {
  Firestore,
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export type CognitiveContext = {
  id: string;
  userId: string;
  content: string;
  tags: string[];
  salience: number;
  parentId?: string;
  timestamp: any; // serverTimestamp
  last_used: any; // serverTimestamp
  engagement_score: number;
};

/**
 * Saves a single strategic thought or justification (a 'Memory') to the Firestore
 * Cognitive Context collection, including salience and decay parameters.
 * @param db The Firestore instance.
 * @param userId The ID of the authenticated user.
 * @param context The memory object to save.
 */
export function saveCognitiveContext(
  db: Firestore,
  userId: string,
  context: Omit<
    CognitiveContext,
    'id' | 'userId' | 'timestamp' | 'last_used' | 'engagement_score'
  > & {
    salience: number;
  }
) {
  if (!userId) {
    throw new Error('User must be authenticated to save cognitive context.');
  }

  const collectionRef = collection(db, 'users', userId, 'cognitive_context');

  const clampedSalience = Math.min(1.0, Math.max(0.0, context.salience));

  const dataToSave = {
    ...context,
    userId: userId,
    timestamp: serverTimestamp(),
    last_used: serverTimestamp(),
    engagement_score: clampedSalience,
    salience: clampedSalience,
  };

  addDoc(collectionRef, dataToSave).catch(error => {
    errorEmitter.emit(
      'permission-error',
      new FirestorePermissionError({
        path: collectionRef.path,
        operation: 'create',
        requestResourceData: dataToSave,
      })
    );
  });
}
    