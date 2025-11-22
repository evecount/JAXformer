'use client';
import {
  Firestore,
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export type LLMConfiguration = {
  id: string;
  userId: string;
  name: string;
  description: string;
  hyperparameters: string; // JSON string
  createdAt: any; // serverTimestamp
};

export function saveLLMConfiguration(
  db: Firestore,
  userId: string,
  config: Omit<LLMConfiguration, 'id' | 'userId' | 'createdAt'>
) {
  if (!userId) {
    throw new Error('User must be authenticated to save a configuration.');
  }

  const collectionRef = collection(db, 'users', userId, 'llmConfigurations');

  const dataToSave = {
    ...config,
    userId: userId,
    createdAt: serverTimestamp(),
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
