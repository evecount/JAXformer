'use client';
import {
  Firestore,
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export type Template = {
  id: string;
  creatorId: string;
  name: string;
  description: string;
  jaxCode: string; // The actual code
  price: number;
  timeSaved?: string; // e.g., "20+ hours"
  createdAt: any;
};

export function saveTemplate(
  db: Firestore,
  userId: string,
  template: Omit<Template, 'id' | 'creatorId' | 'createdAt'>
) {
  if (!userId) {
    throw new Error('User must be authenticated to save a template.');
  }

  const collectionRef = collection(db, 'templates');

  const dataToSave = {
    ...template,
    creatorId: userId,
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
