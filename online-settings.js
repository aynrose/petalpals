// PETAL PALS ONLINE SETTINGS
// Until these five are filled in, the game works as normal but only for one player.
// Copy each one from Firebase (Project settings > Your apps) and keep the " " marks.
window.PETAL_ONLINE = {
  apiKey: "PASTE_HERE",
  authDomain: "PASTE_HERE",
  databaseURL: "PASTE_HERE",
  projectId: "PASTE_HERE",
  appId: "PASTE_HERE"
};

// PETAL PALS PAYMENT
// Payment stays closed until "qr" and one contact (whatsapp or email) are filled in.
window.PETAL_PAY = {
  qr: "payment-qr.png",    // the name of your QR picture, for example "payment-qr.png"
  name: "AYNROSE ENTERPRISE",// the name people see when they pay
  whatsapp: "PASTE_HERE",  // with country code and no plus sign, for example 60123456789
  email: "PASTE_HERE",
  world: "PASTE_HERE"      // a payment link for other countries (starts with https://), or leave it as it is
};
