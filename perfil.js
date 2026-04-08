// Leer parámetros de la URL
const params = new URLSearchParams(window.location.search);

const nombre = params.get("nombre");
const telefono = params.get("tel");
const empresa = params.get("empresa");
const correo = params.get("correo");

// Mostrar datos
document.getElementById("nombre").textContent = nombre || "Sin nombre";
document.getElementById("empresa").textContent = empresa || "";
document.getElementById("telefono").textContent = telefono || "";
document.getElementById("correo").textContent = correo || "";

// Botón llamar
document.getElementById("btnLlamar").href = `tel:${telefono}`;

// Botón WhatsApp (con código de México +52)
document.getElementById("btnWhats").href = `https://wa.me/52${telefono}`;

// Guardar contacto (VCARD)
document.getElementById("guardar").addEventListener("click", () => {

  const vcard = `
BEGIN:VCARD
VERSION:3.0
FN:${nombre}
ORG:${empresa}
TEL:${telefono}
EMAIL:${correo}
END:VCARD
`;

  const blob = new Blob([vcard], { type: "text/vcard" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `${nombre}.vcf`;
  a.click();
});