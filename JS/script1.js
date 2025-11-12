const { jsPDF } = window.jspdf;

document.getElementById("cvForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = new FormData(e.target);
  const pdf = new jsPDF();

  let y = 10;
  pdf.setFontSize(14);
  pdf.text("Hoja de Vida", 105, y, { align: "center" });
  y += 10;
  pdf.setFontSize(10);

  for (let [key, value] of form.entries()) {
    if (value && key !== "foto") {
      pdf.text(`${key}: ${value}`, 10, y);
      y += 7;
      if (y > 270) {
        pdf.addPage();
        y = 10;
      }
    }
  }

  const file = document.getElementById("foto").files[0];
  if (file) {
    const imgData = await readFileAsDataURL(file);
    pdf.addImage(imgData, "JPEG", 150, 10, 40, 40);
  }

  pdf.save("Hoja_de_Vida.pdf");
});

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Modal de términos
document.getElementById("verTerminos").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("modalTerminos").classList.remove("hidden");
});
document.getElementById("cerrarModal").addEventListener("click", () => {
  document.getElementById("modalTerminos").classList.add("hidden");
});
// JavaScript Document