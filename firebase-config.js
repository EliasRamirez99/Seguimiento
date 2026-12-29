// ============================================================
//  CONFIGURACIÓN DE FIREBASE
//  Pegá acá los datos de TU proyecto de Firebase.
//  Firebase Console → ⚙ Configuración del proyecto → "Tus apps"
//  → App web → "SDK setup and configuration" → Config.
//
//  La apiKey va en el frontend y NO es secreta (es normal y esperado).
//  La seguridad real la dan las reglas de Firestore (archivo firestore.rules).
// ============================================================
window.FIREBASE_CONFIG = {
  apiKey: "PEGAR_API_KEY",
  authDomain: "PEGAR_PROJECT.firebaseapp.com",
  projectId: "PEGAR_PROJECT",
  storageBucket: "PEGAR_PROJECT.appspot.com",
  messagingSenderId: "PEGAR_SENDER_ID",
  appId: "PEGAR_APP_ID"
};
