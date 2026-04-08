// Obtener la data de la URL
const params = new URLSearchParams(window.location.search);
const data = params.get("data");

// Generar QR
const qr = new QRCode(document.getElementById("qr"), {
  text: decodeURIComponent(data),
  width: 200,
  height: 200
});

