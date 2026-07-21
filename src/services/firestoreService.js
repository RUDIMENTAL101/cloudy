// Firestore CRUD helpers for folders and file metadata.
// Actual binary file bytes live in Firebase Storage; this collection
// stores the metadata + download URL for each uploaded file, and a
// separate collection for folders so files can be organized.
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase';

const filesCol = collection(db, 'files');
const foldersCol = collection(db, 'folders');

// --- Folders ---

export function subscribeToFolders(userId, parentId, callback) {
  const q = query(
    foldersCol,
    where('ownerId', '==', userId),
    where('parentId', '==', parentId || null),
    orderBy('name')
  );
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}

export function createFolder(userId, name, parentId = null) {
  return addDoc(foldersCol, {
    name,
    ownerId: userId,
    parentId,
    createdAt: serverTimestamp(),
  });
}

export function renameFolder(folderId, name) {
  return updateDoc(doc(db, 'folders', folderId), { name });
}

export function deleteFolder(folderId) {
  return deleteDoc(doc(db, 'folders', folderId));
}

// --- Files (metadata) ---

export function subscribeToFiles(userId, folderId, callback) {
  const q = query(
    filesCol,
    where('ownerId', '==', userId),
    where('folderId', '==', folderId || null),
    orderBy('name')
  );
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}

export function createFileRecord({ ownerId, userId, folderId, name, size, type, downloadURL, storagePath }) {
  return addDoc(filesCol, {
    ownerId: ownerId ?? userId,
    folderId: folderId || null,
    name,
    size,
    type,
    downloadURL,
    storagePath,
    createdAt: serverTimestamp(),
  });
}

export function renameFile(fileId, name) {
  return updateDoc(doc(db, 'files', fileId), { name });
}

export function deleteFileRecord(fileId) {
  return deleteDoc(doc(db, 'files', fileId));
}
