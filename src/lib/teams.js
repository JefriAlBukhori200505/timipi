import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore'
import { db } from './firebase'

const col = collection(db, 'teams')

const fromDoc = (snap) => {
  const d = snap.data({ serverTimestamps: 'estimate' })
  return { ...d, id: snap.id, createdAt: d.createdAt?.toMillis?.() ?? Date.now() }
}

export function subscribeTeams(onData, onError) {
  return onSnapshot(query(col, orderBy('createdAt', 'desc')), (s) => onData(s.docs.map(fromDoc)), onError)
}

export async function addTeam(team) {
  const ref = await addDoc(col, { ...team, status: 'OPEN', createdAt: serverTimestamp() })
  return { ...team, id: ref.id, status: 'OPEN' }
}

export const updateTeam = (id, patch) => updateDoc(doc(db, 'teams', id), patch)
export const removeTeam = (id) => deleteDoc(doc(db, 'teams', id))

export const today = () => new Date().toISOString().slice(0, 10)
export const isLive = (t) => t.deadline >= today()
export const daysLeft = (d) => Math.ceil((new Date(d + 'T23:59:59') - new Date()) / 864e5)

export function waLink(t) {
  let n = String(t.wa || '').replace(/\D/g, '')
  if (n.startsWith('0')) n = '62' + n.slice(1)
  const msg = `Halo ${t.creator}, saya melihat ajakan lomba ${t.title} di Timipi. Saya berminat bergabung pada posisi ${t.prodi.join(' / ')}. Apakah kuota masih tersedia?`
  return `https://wa.me/${n}?text=${encodeURIComponent(msg)}`
}
