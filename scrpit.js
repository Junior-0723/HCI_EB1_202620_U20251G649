/* =========================================================
   BIBLIORED - Lógica de navegación e interacciones
   JavaScript puro (sin frameworks, librerías ni servidores)
   Todos los datos mostrados son ficticios con fines demostrativos.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* -------------------------------------------------------
     1. NAVEGACIÓN ENTRE PANTALLAS (SPA en un solo index.html)
     ------------------------------------------------------- */
  const screens = document.querySelectorAll(".screen");
  const navButtons = document.querySelectorAll(".nav-link");
  const brandLink = document.querySelector(".brand-logo");
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  const statusBanner = document.getElementById("status-banner");

  function showStatus(message) {
    statusBanner.textContent = message;
    statusBanner.hidden = false;
  }

  function clearStatus() {
    statusBanner.textContent = "";
    statusBanner.hidden = true;
  }

  function showScreen(targetId, updateHash = true) {
    let found = false;

    screens.forEach((section) => {
      const isTarget = section.id === targetId;
      section.hidden = !isTarget;
      section.classList.toggle("is-visible", isTarget);
      if (isTarget) found = true;
    });

    if (!found) return;

    navButtons.forEach((btn) => {
      const isCurrent = btn.dataset.target === targetId;
      btn.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    // Cerrar menú móvil después de elegir una pantalla
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    clearStatus();

    if (updateHash && window.location.hash !== `#${targetId}`) {
      history.replaceState(null, "", `#${targetId}`);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      showScreen(btn.dataset.target);
    });
  });

  if (brandLink) {
    brandLink.addEventListener("click", (event) => {
      event.preventDefault();
      showScreen("pantalla-1");
    });
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Compatibilidad con enlace directo mediante hash (#pantalla-1, #pantalla-2, #pantalla-3)
  const validIds = ["pantalla-1", "pantalla-2", "pantalla-3"];
  const initialHash = window.location.hash.replace("#", "");
  if (validIds.includes(initialHash)) {
    showScreen(initialHash, false);
  } else {
    showScreen("pantalla-1", false);
  }

  /* -------------------------------------------------------
     2. PANTALLA 1: BÚSQUEDA, FILTROS Y MÓDULO DE LECTURA
     ------------------------------------------------------- */
  const formBuscarP1 = document.getElementById("form-buscar-p1");
  const inputBuscarP1 = document.getElementById("input-buscar-p1");
  const btnAplicarP1 = document.getElementById("btn-aplicar-p1");

  formBuscarP1.addEventListener("submit", (event) => {
    event.preventDefault();
    const termino = inputBuscarP1.value.trim();
    if (!termino) {
      showStatus("Ingresa un título o palabra clave para realizar la consulta.");
      inputBuscarP1.focus();
      return;
    }
    showStatus(`Consulta de demostración aplicada para: "${termino}". Mostrando recurso seleccionado.`);
  });

  btnAplicarP1.addEventListener("click", () => {
    const cat = document.getElementById("p1-categoria").selectedOptions[0].text;
    const edad = document.getElementById("p1-edad").selectedOptions[0].text;
    const orden = document.getElementById("p1-orden").selectedOptions[0].text;
    const mod = document.getElementById("p1-modalidad").selectedOptions[0].text;
    showStatus(`Filtros aplicados (Pantalla 1): ${cat} · ${edad} · Orden ${orden} · Modalidad ${mod}.`);
  });

  // Módulo de lectura iniciando estrictamente en Capítulo 2, Página 5
  const paginasLectura = [
    {
      capitulo: 2,
      pagina: 5,
      parrafos: [
        "[Texto ficticio de demostración para el visor de lectura de BIBLIORED]",
        "La mañana avanzaba con calma en la sala de lectura digital mientras la historia retomaba su curso en el segundo capítulo. Cada detalle de la narración quedaba organizado por página para permitir que el lector continúe exactamente desde el punto donde detuvo su última sesión.",
        "Gracias a la sincronización de BIBLIORED, el punto de lectura (Capítulo 2, Página 5) se mantiene disponible desde cualquier dispositivo electrónico conectado a la red municipal, evitando desplazamientos innecesarios para consultar el ejemplar."
      ]
    },
    {
      capitulo: 2,
      pagina: 6,
      parrafos: [
        "[Texto ficticio de demostración — Continuación del Capítulo 2, Página 6]",
        "Al pasar a la página siguiente, el lector conserva la tipografía legible, el alto contraste y la navegación por teclado para recorrer el documento cómodamente desde computadora, tableta o teléfono móvil.",
        "Puedes regresar en cualquier momento a la página anterior con el botón «Anterior»."
      ]
    },
    {
      capitulo: 2,
      pagina: 7,
      parrafos: [
        "[Texto ficticio de demostración — Continuación del Capítulo 2, Página 7]",
        "Este visor demuestra el acceso directo al material digital de la red de bibliotecas municipales sin necesidad de instalar aplicaciones externas."
      ]
    }
  ];

  let indicePaginaActual = 0; // Índice 0 = Capítulo 2, Página 5
  const btnPagAnterior = document.getElementById("btn-pag-anterior");
  const btnPagSiguiente = document.getElementById("btn-pag-siguiente");
  const indicadorPagina = document.getElementById("indicador-pagina");
  const lectorUbicacion = document.getElementById("lector-ubicacion");
  const contenidoLectura = document.getElementById("contenido-lectura");

  function renderLectura() {
    const actual = paginasLectura[indicePaginaActual];
    indicadorPagina.textContent = `Cap. ${actual.capitulo} · Pág. ${actual.pagina}`;
    lectorUbicacion.innerHTML = `Harry Potter y el prisionero de Azkaban — <strong>Capítulo ${actual.capitulo}, Página ${actual.pagina}</strong>`;

    contenidoLectura.innerHTML = `
      <h3 class="reader-chapter-heading">Capítulo ${actual.capitulo} — Página ${actual.pagina}</h3>
      ${actual.parrafos
        .map((texto, idx) => (idx === 0 ? `<p><em>${texto}</em></p>` : `<p>${texto}</p>`))
        .join("")}
    `;

    btnPagAnterior.disabled = indicePaginaActual === 0;
    btnPagSiguiente.disabled = indicePaginaActual === paginasLectura.length - 1;
  }

  btnPagAnterior.addEventListener("click", () => {
    if (indicePaginaActual > 0) {
      indicePaginaActual -= 1;
      renderLectura();
    }
  });

  btnPagSiguiente.addEventListener("click", () => {
    if (indicePaginaActual < paginasLectura.length - 1) {
      indicePaginaActual += 1;
      renderLectura();
    }
  });

  renderLectura();

  /* -------------------------------------------------------
     3. PANTALLA 2: FILTROS Y BOTÓN "SEPARAR LIBRO"
     ------------------------------------------------------- */
  const btnAplicarP2 = document.getElementById("btn-aplicar-p2");
  const btnSepararLibro = document.getElementById("btn-separar-libro");
  const estadoLibroNoe = document.getElementById("estado-libro-noe");
  const mensajeSeparacion = document.getElementById("mensaje-separacion");
  let libroSeparado = false;

  btnAplicarP2.addEventListener("click", () => {
    const cat = document.getElementById("p2-categoria").selectedOptions[0].text;
    const edad = document.getElementById("p2-edad").selectedOptions[0].text;
    const orden = document.getElementById("p2-orden").selectedOptions[0].text;
    const mod = document.getElementById("p2-modalidad").selectedOptions[0].text;
    showStatus(`Filtros aplicados (Disponibilidad): ${cat} · ${edad} · Orden ${orden} · Modalidad ${mod}.`);
  });

  btnSepararLibro.addEventListener("click", () => {
    libroSeparado = !libroSeparado;

    if (libroSeparado) {
      estadoLibroNoe.textContent = "Separado (Demostración)";
      estadoLibroNoe.className = "status-pill status-pending";
      btnSepararLibro.textContent = "Cancelar separación";
      mensajeSeparacion.textContent =
        "El libro de Noé fue separado correctamente en Sede Central (simulación local sin base de datos). Recógelo dentro de las próximas 24 horas.";
      showStatus("Separación registrada en pantalla para: El libro de Noé (Sede Central).");
    } else {
      estadoLibroNoe.textContent = "Disponible";
      estadoLibroNoe.className = "status-pill status-available";
      btnSepararLibro.textContent = "Separar libro";
      mensajeSeparacion.textContent =
        "Separa el ejemplar antes de trasladarte a la sede para asegurar su disponibilidad.";
      showStatus("La separación de demostración fue cancelada. El libro de Noé vuelve a figurar Disponible.");
    }
  });

  /* -------------------------------------------------------
     4. PANTALLA 3: VALIDACIÓN, DÍAS L-D, FILTRO, AVISOS Y RECLAMOS
     ------------------------------------------------------- */
  const btnValidarRegistro = document.getElementById("btn-validar-registro");
  const estadoValidacionPedro = document.getElementById("estado-validacion-pedro");

  btnValidarRegistro.addEventListener("click", () => {
    estadoValidacionPedro.innerHTML = '<span class="status-pill status-available">Registro validado</span>';
    btnValidarRegistro.textContent = "Registro validado";
    btnValidarRegistro.disabled = true;
    showStatus("Registro validado: Pedro Pérez — El libro de Noé (acción demostrativa local).");
  });

  // Datos ficticios de usuarios registrados por día (Lunes a Domingo)
  const registrosPorDia = {
    lunes: {
      etiqueta: "Día Lunes",
      usuarios: [
        { nombre: "Pedro Pérez", recurso: "El libro de Noé", tiempo: "12 horas", urgente: true },
        { nombre: "María Salazar", recurso: "Historia del Valle", tiempo: "3 días", urgente: false },
        { nombre: "Jorge Ramírez", recurso: "Atlas Municipal", tiempo: "18 horas", urgente: true }
      ]
    },
    martes: {
      etiqueta: "Día Martes",
      usuarios: [
        { nombre: "Sofía Delgado", recurso: "Cuentos Andinos", tiempo: "4 días", urgente: false },
        { nombre: "Luis Fernández", recurso: "Manual de Archivo", tiempo: "8 horas", urgente: true }
      ]
    },
    miercoles: {
      etiqueta: "Día Miércoles",
      usuarios: [
        { nombre: "Elena Vargas", recurso: "Arquitectura Local", tiempo: "2 días", urgente: false },
        { nombre: "Mateo Castillo", recurso: "Guía de Botánica", tiempo: "20 horas", urgente: true }
      ]
    },
    jueves: {
      etiqueta: "Día Jueves",
      usuarios: [
        { nombre: "Carmen Navarro", recurso: "Crónicas Urbanas", tiempo: "5 días", urgente: false }
      ]
    },
    viernes: {
      etiqueta: "Día Viernes",
      usuarios: [
        { nombre: "Diego Morales", recurso: "Ensayos de Lectura", tiempo: "10 horas", urgente: true },
        { nombre: "Valeria Soto", recurso: "Poesía Contemporánea", tiempo: "3 días", urgente: false }
      ]
    },
    sabado: {
      etiqueta: "Día Sábado",
      usuarios: [
        { nombre: "Andrés Paredes", recurso: "El libro de Noé", tiempo: "6 días", urgente: false }
      ]
    },
    domingo: {
      etiqueta: "Día Domingo",
      usuarios: [
        { nombre: "Paula Herrera", recurso: "Relatos Infantiles", tiempo: "16 horas", urgente: true }
      ]
    }
  };

  let diaActual = "lunes";
  const botonesVerDia = document.querySelectorAll(".btn-ver-dia");
  const filasDias = document.querySelectorAll(".day-row");
  const tituloDiaSeleccionado = document.getElementById("titulo-dia-seleccionado");
  const filtroUsuariosDia = document.getElementById("filtro-usuarios-dia");
  const tablaUsuariosDia = document.getElementById("tabla-usuarios-dia");
  const avisoFeedback = document.getElementById("aviso-feedback");
  const btnMandarAvisoGeneral = document.getElementById("btn-mandar-aviso-general");

  function renderUsuariosDelDia() {
    const infoDia = registrosPorDia[diaActual];
    const filtro = filtroUsuariosDia.value;

    tituloDiaSeleccionado.textContent = infoDia.etiqueta;

    const filtrados = infoDia.usuarios.filter((u) => {
      if (filtro === "urgente") return u.urgente;
      if (filtro === "normal") return !u.urgente;
      return true;
    });

    if (filtrados.length === 0) {
      tablaUsuariosDia.innerHTML = `
        <tr>
          <td colspan="4">No hay usuarios que coincidan con el filtro seleccionado para ${infoDia.etiqueta}.</td>
        </tr>
      `;
      return;
    }

    tablaUsuariosDia.innerHTML = filtrados
      .map(
        (u) => `
        <tr>
          <td><strong>${u.nombre}</strong></td>
          <td>${u.recurso}</td>
          <td>
            <span class="status-pill ${u.urgente ? "status-busy" : "status-available"}">
              ${u.tiempo}
            </span>
          </td>
          <td>
            <button type="button" class="btn btn-secondary btn-aviso-individual" data-usuario="${u.nombre}">
              Mandar aviso
            </button>
          </td>
        </tr>
      `
      )
      .join("");

    // Eventos de aviso individual
    tablaUsuariosDia.querySelectorAll(".btn-aviso-individual").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nombre = btn.dataset.usuario;
        btn.textContent = "Aviso enviado";
        btn.disabled = true;
        avisoFeedback.textContent = `Aviso de vencimiento preparado para ${nombre} (${infoDia.etiqueta}, demostración local).`;
      });
    });
  }

  botonesVerDia.forEach((btn) => {
    btn.addEventListener("click", () => {
      diaActual = btn.dataset.day;

      filasDias.forEach((fila) => {
        fila.classList.toggle("is-selected", fila.dataset.day === diaActual);
      });

      botonesVerDia.forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.day === diaActual));
      });

      avisoFeedback.textContent = `Mostrando registros del ${registrosPorDia[diaActual].etiqueta}.`;
      renderUsuariosDelDia();
    });
  });

  filtroUsuariosDia.addEventListener("change", renderUsuariosDelDia);

  btnMandarAvisoGeneral.addEventListener("click", () => {
    const etiqueta = registrosPorDia[diaActual].etiqueta;
    avisoFeedback.textContent = `Se generó el aviso de recordatorio para los usuarios filtrados del ${etiqueta} (simulación sin envío real).`;
    showStatus(`Aviso grupal confirmado en pantalla para ${etiqueta}.`);
  });

  // Resolución de reclamos y necesidades
  document.querySelectorAll(".btn-resolver-reclamo").forEach((btn) => {
    btn.addEventListener("click", () => {
      const acciones = btn.closest(".claim-actions");
      const estado = acciones.querySelector(".status-pill");
      estado.textContent = "Resuelto";
      estado.className = "status-pill status-available";
      btn.textContent = "Atendido";
      btn.disabled = true;
      showStatus("Reclamo o necesidad marcado como resuelto en el panel local.");
    });
  });

  // Inicializar tabla del Día Lunes
  renderUsuariosDelDia();
});