// Configuração da nuvem do Guapos (Firebase).
// Enquanto ficar null, o app funciona só neste aparelho: sem login e sem sincronizar.
// Este arquivo NÃO vai no build (dist/): o que está publicado no GitHub não é apagado ao publicar uma versão nova.
// Veja COMO-COLOCAR-NO-FIREBASE.md.
window.GUAPOS_FIREBASE = const firebaseConfig = {
  apiKey: "AIzaSyBBq6YZ6_3FyWPTIFI0gwg1AYtU8fq9M2A",
  authDomain: "guapos-57622.firebaseapp.com",
  projectId: "guapos-57622",
  storageBucket: "guapos-57622.firebasestorage.app",
  messagingSenderId: "384036344828",
  appId: "1:384036344828:web:4cb41c3a3bc793d92f5879"
};