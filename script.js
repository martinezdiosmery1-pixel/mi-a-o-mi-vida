document.addEventListener("DOMContentLoaded", function () {

  const contenido = document.getElementById("contenido");
  const botonPerfil = document.getElementById("guardarPerfil");

  // Guardar perfil
  botonPerfil.addEventListener("click", function () {
    const nombre = document.getElementById("nombre").value.trim();
    const meta = document.getElementById("meta").value.trim();

    if (!nombre || !meta) {
      alert("Completa tu nombre y tu objetivo. 💙");
      return;
    }

    localStorage.setItem("miNombre", nombre);
    localStorage.setItem("miMeta", meta);

    document.getElementById("saludo").textContent =
      "¡Hola, " + nombre + "! 💙";

    document.getElementById("mensajePerfil").textContent =
      "Tu objetivo: " + meta + " ✨";
  });

  // Recuperar perfil
  const nombreGuardado = localStorage.getItem("miNombre");
  const metaGuardada = localStorage.getItem("miMeta");

  if (nombreGuardado) {
    document.getElementById("saludo").textContent =
      "¡Hola, " + nombreGuardado + "! 💙";
    document.getElementById("nombre").value = nombreGuardado;
  }

  if (metaGuardada) {
    document.getElementById("meta").value = metaGuardada;
    document.getElementById("mensajePerfil").textContent =
      "Tu objetivo: " + metaGuardada + " ✨";
  }

  // Secciones
  const secciones = {
    ahorro: `
      <h2>💰 Mi ahorro</h2>
      <p>Cada pequeño ahorro cuenta.</p>
      <label>Mi meta mensual</label>
      <input type="number" id="metaAhorro" min="0" placeholder="Cantidad">
      <label>¿Cuánto he ahorrado?</label>
      <input type="number" id="cantidadAhorro" min="0" placeholder="Cantidad">
      <button id="guardarAhorro">Guardar ahorro</button>
      <div id="resultadoAhorro"></div>
    `,

    cuerpo: `
      <h2>🌸 Mi cuerpo y bienestar</h2>
      <p>Cuida tu bienestar a tu propio ritmo.</p>
      <label>¿Qué actividad realizaste?</label>
      <input id="actividad" placeholder="Caminar, bailar, jugar...">
      <label>¿Realizaste alguna actividad hoy?</label>
      <select id="hiceActividad">
        <option value="">Selecciona</option>
        <option>Sí</option>
        <option>No</option>
      </select>
      <button id="guardarActividad">Guardar actividad</button>
      <div id="resultadoActividad"></div>
    `,

    estudio: `
      <h2>📚 Mi espacio de estudio</h2>
      <p>Cada día puedes aprender algo nuevo.</p>
      <label>¿Estudiaste hoy?</label>
      <select id="estudie">
        <option value="">Selecciona</option>
        <option>Sí</option>
        <option>No</option>
      </select>
      <label>¿Qué aprendiste?</label>
      <textarea id="aprendizaje" placeholder="Escribe lo que aprendiste..."></textarea>
      <button id="guardarEstudio">Guardar aprendizaje</button>
      <div id="resultadoEstudio"></div>
    `,

    fe: `
      <h2>🙏 Mi fe y espíritu</h2>
      <p>Un momento para agradecer y reflexionar.</p>
      <label>¿Qué hiciste hoy?</label>
      <select id="actividadFe">
        <option value="">Selecciona</option>
        <option>Leí la Biblia</option>
        <option>Oré</option>
        <option>Reflexioné</option>
        <option>Varias actividades</option>
      </select>
      <label>Mi reflexión</label>
      <textarea id="reflexion" placeholder="Escribe tu reflexión..."></textarea>
      <button id="guardarFe">Guardar reflexión</button>
      <div id="resultadoFe"></div>
    `
  };

  // Abrir secciones
  document.querySelectorAll("[data-seccion]").forEach(function (boton) {
    boton.addEventListener("click", function () {
      const seccion = boton.dataset.seccion;
      contenido.innerHTML = secciones[seccion];

      // Recuperar los datos guardados de esta sección
      const datos = JSON.parse(
        localStorage.getItem("registro_" + seccion) || "{}"
      );

      Object.keys(datos).forEach(function (id) {
        const campo = document.getElementById(id);
        if (campo) campo.value = datos[id];
      });

      activarGuardado(seccion);
      contenido.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Guardar información de cada sección
  function activarGuardado(seccion) {
    const configuracion = {
      ahorro: {
        boton: "guardarAhorro",
        campos: ["metaAhorro", "cantidadAhorro"],
        resultado: "resultadoAhorro"
      },
      cuerpo: {
        boton: "guardarActividad",
        campos: ["actividad", "hiceActividad"],
        resultado: "resultadoActividad"
      },
      estudio: {
        boton: "guardarEstudio",
        campos: ["estudie", "aprendizaje"],
        resultado: "resultadoEstudio"
      },
      fe: {
        boton: "guardarFe",
        campos: ["actividadFe", "reflexion"],
        resultado: "resultadoFe"
      }
    };

    const config = configuracion[seccion];

    document.getElementById(config.boton).addEventListener("click", function () {
      const datos = {};

      config.campos.forEach(function (id) {
        datos[id] = document.getElementById(id).value;
      });

      if (config.campos.some(function (id) {
        return !datos[id].trim();
      })) {
        alert("Completa los campos antes de guardar. 💙");
        return;
      }

      localStorage.setItem(
        "registro_" + seccion,
        JSON.stringify(datos)
      );

      document.getElementById(config.resultado).textContent =
        "¡Tus datos se guardaron correctamente! ✨";
    });
  }

});
