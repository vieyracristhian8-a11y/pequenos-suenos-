document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formRegistro");
  const password = document.getElementById("password");
  const confirmar = document.getElementById("confirmarPassword");
  const mensaje = document.getElementById("mensajeEstado");

  if (!form) return;

  const validarCoincidencia = () => {
    if (confirmar.value !== password.value) {
      confirmar.setCustomValidity("Las contraseñas no coinciden.");
    } else {
      confirmar.setCustomValidity("");
    }
  };

  password.addEventListener("input", validarCoincidencia);
  confirmar.addEventListener("input", validarCoincidencia);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    validarCoincidencia();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      mensaje.className = "alert alert-danger";
      mensaje.textContent = "Revisa los campos marcados en rojo antes de enviar.";
      mensaje.classList.remove("d-none");
      return;
    }

    form.classList.add("was-validated");
    mensaje.className = "alert alert-success";
    mensaje.textContent = "¡Registro validado correctamente! (Simulación local sin base de datos).";
    mensaje.classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
  });
});