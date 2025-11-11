document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.getElementById("logoutBtn");
  const tablaContainer = document.getElementById("tablaSolicitudes");
  const mainContent = document.getElementById("mainContent");

  // Cerrar sesión
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("usuario");
    window.location.href = "login.html";
  });

  // Elementos para filtros y contadores
  let filtroActual = "todas";

  // Render principal
  async function cargarSolicitudes() {
    try {
      const response = await fetch("http://localhost:4000/api/solicitudes");
      const solicitudes = await response.json();

      // Contadores
      const total = solicitudes.length;
      const pendientes = solicitudes.filter((s) => s.estado === "Pendiente").length;
      const aprobadas = solicitudes.filter((s) => s.estado === "Aprobada").length;
      const rechazadas = solicitudes.filter((s) => s.estado === "Rechazada").length;


      // Filtros visuales
      let filtradas = solicitudes;
      if (filtroActual !== "todas") {
        filtradas = solicitudes.filter((s) => s.estado === filtroActual);
      }

      mainContent.innerHTML = `
        <h2>Solicitudes de Vacaciones</h2>
        <div class="resumen">
          <span class="badge total">Total: ${total}</span>
          <span class="badge pendientes">Pendientes: ${pendientes}</span>
          <span class="badge aprobadas">Aprobadas: ${aprobadas}</span>
          <span class="badge rechazadas">Rechazadas: ${rechazadas}</span>
        </div>

        <div class="filtros">
          <button class="btn-filtro ${filtroActual === "todas" ? "activo" : ""}" data-estado="todas">Todas</button>
          <button class="btn-filtro ${filtroActual === "Pendiente" ? "activo" : ""}" data-estado="Pendiente">Pendientes</button>
          <button class="btn-filtro ${filtroActual === "Aprobada" ? "activo" : ""}" data-estado="Aprobada">Aprobadas</button>
          <button class="btn-filtro ${filtroActual === "Rechazada" ? "activo" : ""}" data-estado="Rechazada">Rechazadas</button>

        </div>

        <div id="tablaSolicitudes"></div>
      `;

      renderTabla(filtradas);
      activarFiltros();
    } catch (err) {
      console.error(err);
      tablaContainer.innerHTML = `<p style="color:red;">Error al cargar solicitudes.</p>`;
    }
  }

  // Crear tabla
  function renderTabla(solicitudes) {
    let html = `
      <table class="tabla-solicitudes">
        <thead>
          <tr>
            <th>ID</th>
            <th>Usuario</th>
            <th>Inicio</th>
            <th>Fin</th>
            <th>Motivo</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
    `;

    solicitudes.forEach((s) => {
      const fechaInicio = new Date(s.fecha_desde).toLocaleDateString();
      const fechaFin = new Date(s.fecha_hasta).toLocaleDateString();

      let estadoClase = "";
      if (s.estado === "aprobada") estadoClase = "estado-aprobada";
      else if (s.estado === "rechazada") estadoClase = "estado-rechazada";
      else estadoClase = "estado-pendiente";

      html += `
        <tr>
          <td>${s.id}</td>
          <td>${s.nombre_empleado || "Sin nombre"}</td>
          <td>${fechaInicio}</td>
          <td>${fechaFin}</td>
          <td>${s.motivo}</td>
          <td><span class="estado ${estadoClase}">${s.estado}</span></td>
          <td>
            <button class="btn-aprobar ${s.estado === "aprobada" ? "activo" : ""}" data-id="${s.id}">Aprobar</button>
            <button class="btn-rechazar ${s.estado === "rechazada" ? "activo" : ""}" data-id="${s.id}">Rechazar</button>
          </td>
        </tr>
      `;
    });

    html += `</tbody></table>`;
    document.getElementById("tablaSolicitudes").innerHTML = html;

    // Eventos de botones
    document.querySelectorAll(".btn-aprobar").forEach((btn) => {
      btn.addEventListener("click", () => actualizarEstado(btn.dataset.id, "Aprobada"));
    });
    document.querySelectorAll(".btn-rechazar").forEach((btn) => {
      btn.addEventListener("click", () => actualizarEstado(btn.dataset.id, "Rechazada"));
    });
  }

  // Cambiar estado
  async function actualizarEstado(id, estado) {
    try {
      await fetch(`http://localhost:4000/api/solicitudes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ estado }),
      });
      cargarSolicitudes();
    } catch (err) {
      console.error(err);
      alert("Error al actualizar el estado");
    }
  }

  // Filtros dinámicos
  function activarFiltros() {
    document.querySelectorAll(".btn-filtro").forEach((btn) => {
      btn.addEventListener("click", () => {
        filtroActual = btn.dataset.estado;
        cargarSolicitudes();
      });
    });
  }

  cargarSolicitudes();
});
