const form = document.getElementById("formulario");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const telefono = document.getElementById("telefono").value;
  const empresa = document.getElementById("empresa").value;
  const correo = document.getElementById("correo").value;

  // 🔥 Obtener dominio actual (IMPORTANTE)
  const baseURL = window.location.origin;

  // ✅ Crear URL COMPLETA (esto arregla tu problema)
  const url = `${baseURL}/perfil.html?nombre=${encodeURIComponent(nombre)}&tel=${encodeURIComponent(telefono)}&empresa=${encodeURIComponent(empresa)}&correo=${encodeURIComponent(correo)}`;

  // Redirigir a QR
  window.location.href = `qr.html?perfil=${encodeURIComponent(url)}`;
});