// Tanki sloj nad Firestoreom: jedino mjesto koje poznaje Firebase SDK za podatke.
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore'
import { db } from './firebase'

const withId = (snap) => ({ id: snap.id, ...snap.data() })

export async function listDocs(name, orderField) {
  const ref = collection(db, name)
  const q = orderField ? query(ref, orderBy(orderField)) : ref
  const snap = await getDocs(q)
  return snap.docs.map(withId)
}

export async function getItem(name, id) {
  const snap = await getDoc(doc(db, name, id))
  return snap.exists() ? withId(snap) : null
}

export async function addItem(name, data) {
  const ref = await addDoc(collection(db, name), data)
  return { id: ref.id, ...data }
}

export async function setItem(name, id, data) {
  await setDoc(doc(db, name, id), data)
  return { id, ...data }
}

export async function updateItem(name, id, data) {
  await updateDoc(doc(db, name, id), data)
}

export async function removeItem(name, id) {
  await deleteDoc(doc(db, name, id))
}
