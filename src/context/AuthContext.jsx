import { createContext, useContext, useEffect, useRef, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, db } from '../lib/firebase'

const ERRORS = {
  'auth/invalid-credential': 'Email atau password salah.',
  'auth/wrong-password': 'Email atau password salah.',
  'auth/user-not-found': 'Email atau password salah.',
  'auth/invalid-email': 'Format email tidak valid.',
  'auth/email-already-in-use': 'Email sudah terdaftar.',
  'auth/weak-password': 'Password minimal 6 karakter.',
  'auth/too-many-requests': 'Terlalu banyak percobaan. Coba lagi beberapa saat.',
  'auth/network-request-failed': 'Koneksi bermasalah. Periksa internet kamu.',
  'auth/popup-closed-by-user': 'Jendela login Google ditutup.',
  'auth/cancelled-popup-request': 'Jendela login Google ditutup.',
  'auth/popup-blocked': 'Popup diblokir browser. Izinkan popup lalu coba lagi.',
}
const errMsg = (e) => ERRORS[e?.code] || 'Terjadi kesalahan. Coba lagi.'

async function loadProfile(fb) {
  const ref = doc(db, 'users', fb.uid)
  const snap = await getDoc(ref)
  if (snap.exists()) {
    const d = snap.data()
    return { id: fb.uid, name: d.name, email: d.email, role: d.role }
  }
  const email = (fb.email || '').toLowerCase()
  const name = (fb.displayName || email.split('@')[0] || 'Mahasiswa').slice(0, 60)
  await setDoc(ref, { name, email, role: 'user', createdAt: serverTimestamp() })
  return { id: fb.uid, name, email, role: 'user' }
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const registering = useRef(false)

  useEffect(
    () =>
      onAuthStateChanged(auth, async (fb) => {
        if (registering.current) return
        if (!fb) {
          setUser(null)
        } else {
          try {
            setUser(await loadProfile(fb))
          } catch (e) {
            console.error(e)
            setUser(null)
          }
        }
        setLoading(false)
      }),
    [],
  )

  const login = async (email, password) => {
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password)
      setUser(await loadProfile(cred.user))
      return { ok: true }
    } catch (e) {
      return { ok: false, error: errMsg(e) }
    }
  }

  const loginWithGoogle = async () => {
    try {
      const cred = await signInWithPopup(auth, new GoogleAuthProvider())
      setUser(await loadProfile(cred.user))
      return { ok: true }
    } catch (e) {
      return { ok: false, error: errMsg(e) }
    }
  }

  const register = async ({ name, email, password }) => {
    const mail = email.trim().toLowerCase()
    const nm = name.trim()
    if (nm.length < 3) return { ok: false, error: 'Nama minimal 3 karakter.' }
    if (password.length < 6) return { ok: false, error: 'Password minimal 6 karakter.' }
    registering.current = true
    try {
      const cred = await createUserWithEmailAndPassword(auth, mail, password)
      await updateProfile(cred.user, { displayName: nm })
      await setDoc(doc(db, 'users', cred.user.uid), { name: nm, email: mail, role: 'user', createdAt: serverTimestamp() })
      setUser({ id: cred.user.uid, name: nm, email: mail, role: 'user' })
      return { ok: true }
    } catch (e) {
      return { ok: false, error: errMsg(e) }
    } finally {
      registering.current = false
    }
  }

  const logout = async () => {
    await signOut(auth)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, loading, login, loginWithGoogle, register, logout }}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)
