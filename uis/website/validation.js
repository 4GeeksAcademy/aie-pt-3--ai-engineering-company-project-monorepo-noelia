const form = document.getElementById("applicationForm");
const statusMessage = document.getElementById("formStatus");

const fields = {
  fullName: {
    input: document.getElementById("fullName"),
    error: document.getElementById("fullNameError"),
    validate: (value) => {
      if (!value.trim()) return "Escribe tu nombre completo.";
      if (value.trim().length < 3) return "El nombre debe tener al menos 3 caracteres.";
      return "";
    }
  },
  email: {
    input: document.getElementById("email"),
    error: document.getElementById("emailError"),
    validate: (value) => {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!value.trim()) return "Indica un correo electronico de contacto.";
      if (!emailPattern.test(value.trim())) return "Introduce un correo electronico valido.";
      return "";
    }
  },
  phone: {
    input: document.getElementById("phone"),
    error: document.getElementById("phoneError"),
    validate: (value) => {
      const normalized = value.replace(/\s+/g, "");
      const phonePattern = /^[+]?[0-9]{9,15}$/;
      if (!normalized) return "Indica un telefono de contacto.";
      if (!phonePattern.test(normalized)) return "El telefono debe tener entre 9 y 15 digitos.";
      return "";
    }
  },
  role: {
    input: document.getElementById("role"),
    error: document.getElementById("roleError"),
    validate: (value) => {
      if (!value.trim()) return "Especifica tu cargo en la empresa.";
      return "";
    }
  },
  companyName: {
    input: document.getElementById("companyName"),
    error: document.getElementById("companyNameError"),
    validate: (value) => {
      if (!value.trim()) return "Indica el nombre de tu empresa.";
      return "";
    }
  },
  country: {
    input: document.getElementById("country"),
    error: document.getElementById("countryError"),
    validate: (value) => {
      if (!value) return "Selecciona el pais principal de operacion.";
      return "";
    }
  },
  monthlyParcels: {
    input: document.getElementById("monthlyParcels"),
    error: document.getElementById("monthlyParcelsError"),
    validate: (value) => {
      if (!value) return "Indica el volumen mensual estimado.";
      if (Number(value) <= 0) return "El volumen debe ser mayor que 0.";
      return "";
    }
  },
  serviceLevel: {
    input: document.getElementById("serviceLevel"),
    error: document.getElementById("serviceLevelError"),
    validate: (value) => {
      if (!value) return "Selecciona un nivel de servicio.";
      return "";
    }
  },
  operationNeeds: {
    input: document.getElementById("operationNeeds"),
    error: document.getElementById("operationNeedsError"),
    validate: (value) => {
      if (!value.trim()) return "Describe tus necesidades operativas principales.";
      if (value.trim().length < 20) return "Incluye al menos 20 caracteres para entender mejor tu caso.";
      return "";
    }
  }
};

function setFieldState(fieldConfig, message) {
  const { input, error } = fieldConfig;
  const hasError = Boolean(message);
  error.textContent = message;
  input.setAttribute("aria-invalid", hasError ? "true" : "false");
  input.classList.toggle("border-red-600", hasError);
  input.classList.toggle("ring-red-300", hasError);
}

function validateField(fieldName) {
  const fieldConfig = fields[fieldName];
  const value = fieldConfig.input.value;
  const message = fieldConfig.validate(value);
  setFieldState(fieldConfig, message);
  return !message;
}

Object.keys(fields).forEach((fieldName) => {
  const { input } = fields[fieldName];
  input.addEventListener("blur", () => validateField(fieldName));
  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") {
      validateField(fieldName);
    }
  });
});

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalidInput = null;
    let formIsValid = true;

    Object.keys(fields).forEach((fieldName) => {
      const isFieldValid = validateField(fieldName);
      if (!isFieldValid && !firstInvalidInput) {
        firstInvalidInput = fields[fieldName].input;
      }
      formIsValid = formIsValid && isFieldValid;
    });

    if (!formIsValid) {
      statusMessage.textContent = "Hay errores en el formulario. Revisa los campos marcados para continuar.";
      statusMessage.className = "min-h-6 text-sm font-medium text-red-700";
      if (firstInvalidInput) firstInvalidInput.focus();
      return;
    }

    statusMessage.textContent = "Aplicacion enviada correctamente. Nuestro equipo te contactara pronto.";
    statusMessage.className = "min-h-6 text-sm font-medium text-emerald-700";
    form.reset();

    Object.keys(fields).forEach((fieldName) => {
      setFieldState(fields[fieldName], "");
    });
  });
}