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
};

export function saveCognitiveContext(
  db: Firestore,
  userId: string,
  context: Omit<CognitiveContext, 'id' | 'userId' | 'timestamp'>
) {
  if (!userId) {
    throw new Error('User must be authenticated to save cognitive context.');
  }

  const collectionRef = collection(db, 'users', userId, 'cognitive_context');

  const dataToSave = {
    ...context,
    userId: userId,
    timestamp: serverTimestamp(),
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

    