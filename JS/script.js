// Utilidades
const $ = (sel) => document.querySelector(sel);

// Elementos
const tipo = $("#tipo");
const campoRetorno = $("#campoRetorno");
const salida = $("#salida");
const retorno = $("#retorno");
const btnReservar = $("#btnReservar");
const modal = $("#modal");
const confirmar = $("#confirmar");
const cancelar = $("#cancelar");

const form = $("#formReserva");
const detalle = $("#detalleVuelo");
const infoVuelo = $("#infoVuelo");
const btnVolver = $("#btnVolver");

// 1) Mostrar/ocultar fecha de retorno según tipo de vuelo
tipo.addEventListener("change", () => {
  const esIdaVuelta = tipo.value === "idaVuelta";
  campoRetorno.hidden = !esIdaVuelta;
  if (!esIdaVuelta) retorno.value = ""; // limpiar si cambia a "solo ida"
});

// 2) Prevenir fechas pasadas y forzar retorno >= salida
const hoy = new Date().toISOString().split("T")[0];
salida.min = hoy;
retorno.min = hoy;

salida.addEventListener("change", () => {
  retorno.min = salida.value || hoy;
  if (retorno.value && retorno.value < retorno.min) retorno.value = retorno.min;
});

// 3) Abrir modal al hacer clic en Reservar (solo si el formulario está válido)
btnReservar.addEventListener("click", () => {
  // Validación sencilla
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  // Si es ida y vuelta, exigir retorno
  if (tipo.value === "idaVuelta" && !retorno.value) {
    retorno.setCustomValidity("La fecha de retorno es obligatoria para ida y vuelta.");
    retorno.reportValidity();
    retorno.setCustomValidity("");
    return;
  }
  abrirModal();
});

// 4) Lógica del modal (abrir/cerrar con teclado accesible)
function abrirModal(){
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  confirmar.focus();
  document.addEventListener("keydown", escCierra);
}
function cerrarModal(){
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  document.removeEventListener("keydown", escCierra);
  btnReservar.focus();
}
function escCierra(e){ if (e.key === "Escape") cerrarModal(); }

cancelar.addEventListener("click", cerrarModal);
modal.addEventListener("click", (e)=>{ if(e.target === modal) cerrarModal(); });

// 5) Confirmar ? generar resumen y mostrar segunda pantalla
confirmar.addEventListener("click", () => {
  cerrarModal();

  const datos = {
    tipoVuelo: (tipo.value === "idaVuelta") ? "Ida y vuelta" : "Solo ida",
    origen: $("#origen").value.trim(),
    destino: $("#destino").value.trim(),
    salida: salida.value,
    retorno: retorno.value || "—",
    clase: $("#clase").value
  };

  // Precio estimado simple (simulación): base + clase + distancia estimada
  const base = 90;
  const factorClase = { "económica": 1, "ejecutiva": 1.7, "primera": 2.3 }[datos.clase] || 1;
  const distanciaAprox = (datos.origen + datos.destino).length * 8; // truco simpático
  const precio = Math.round((base + distanciaAprox) * factorClase);
const adultos = document.getElementById("adultos").value;
const ninos = document.getElementById("ninos").value;
const totalPasajeros = parseInt(adultos) + parseInt(ninos);

  // Mostramos tarjeta de detalle
  infoVuelo.innerHTML = `
    <p><strong>Tipo de vuelo:</strong> ${datos.tipoVuelo}</p>
    <p><strong>Origen:</strong> ${datos.origen}</p>
    <p><strong>Destino:</strong> ${datos.destino}</p>
    <p><strong>Salida:</strong> ${datos.salida}</p>
    <p><strong>Retorno:</strong> ${datos.retorno}</p>
    <p><strong>Clase:</strong> ${datos.clase}</p>
    <p><strong>Adultos:</strong> ${adultos}</p>
<p><strong>Niños:</strong> ${ninos}</p>
<p><strong>Total de pasajeros:</strong> ${totalPasajeros}</p>
   <p><strong>Precio estimado:</strong> $${precio} USD</p>
    <p class="ok" style="color: var(--ok);">¡Tu reserva está preconfirmada!</p>
  `;

  // Cambiar de pantalla
  form.parentElement.hidden = true;     // sección del formulario
  detalle.hidden = false;
});

// 6) Volver al inicio
btnVolver.addEventListener("click", () => {
  detalle.hidden = true;
  form.parentElement.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
});
