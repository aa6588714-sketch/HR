importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDjM8g_rEL_qFxeaQED_WI0zrcA8MjxaD8",
  authDomain: "hr01-418c5.firebaseapp.com",
  projectId: "hr01-418c5",
  storageBucket: "hr01-418c5.firebasestorage.app",
  messagingSenderId: "826053020125",
  appId: "1:826053020125:web:b266da56952aeb195bce34",
  measurementId: "G-V8P4PPRM2Y"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "Madar net HR";
  const options = {
    body: payload.notification?.body || "لديك إشعار جديد",
    icon: "./logo.svg",
    badge: "./logo.svg",
    dir: "rtl",
    lang: "ar"
  };
  self.registration.showNotification(title, options);
});
