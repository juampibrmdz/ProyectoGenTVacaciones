document.addEventListener("DOMContentLoaded", () => {
    const usuario = JSON.parse(localStorage.getItem("usuario"));
if (usuario) {
  const bienvenida = document.getElementById("bienvenida");
  if (bienvenida) {
    bienvenida.textContent = `Bienvenido, ${usuario.nombre}`;
  }
    // Mostrar resumen de solicitudes en la página principal
    async function mostrarResumenEmpleado() {
    const contenedor = document.getElementById("resumenEmpleado");
    if (!contenedor) return;

    try {
        const res = await fetch("http://localhost:4000/api/solicitudes");
        const solicitudes = await res.json();

        const misSolicitudes = solicitudes.filter(s => s.empleado_id === usuario.id);
        const total = misSolicitudes.length;
        const aprobadas = misSolicitudes.filter(s => s.estado.toLowerCase().trim() === "aprobada").length;
        const rechazadas = misSolicitudes.filter(s => s.estado.toLowerCase().trim() === "rechazada").length;
        const pendientes = misSolicitudes.filter(s => s.estado.toLowerCase().trim() === "pendiente").length;

        let ultima = "";
        if (total > 0) {
        const ult = misSolicitudes[misSolicitudes.length - 1];
        ultima = new Date(ult.fecha_solicitud).toLocaleDateString("es-AR");
        }

        contenedor.innerHTML = `
        <div class="resumen-caja">
            <p><strong>Solicitudes totales:</strong> ${total}</p>
            <p><strong>Aprobadas:</strong> ${aprobadas}</p>
            <p><strong>Rechazadas:</strong> ${rechazadas}</p>
            <p><strong>Pendientes:</strong> ${pendientes}</p>
            ${ultima ? `<p><strong>Última solicitud:</strong> ${ultima}</p>` : ""}
        </div>
        `;
    } catch (err) {
        console.error("Error al cargar el resumen:", err);
    }
    }

    mostrarResumenEmpleado();


}

  const loginForm = document.getElementById("loginForm");
  const logoutBtn = document.getElementById("logoutBtn");
  const mainContent = document.getElementById("mainContent");

// ============================
// 🔐 LOGIN
// ============================
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      const response = await fetch("http://localhost:4000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Mostrar en consola qué devuelve el backend
        console.log("Usuario logueado:", data.usuario);

        // Guardar usuario en localStorage
        localStorage.setItem("usuario", JSON.stringify(data.usuario));

        // Obtener rol en mayúsculas (por si viene en minúsculas)
        const rol = data.usuario.rol?.toUpperCase();

        // Redirigir según el rol
        if (rol === "ADMIN" || rol === "RRHH") {
          window.location.href = "admin.html";
        } else {
          window.location.href = "index.html";
        }
      } else {
        document.getElementById("loginError").textContent = data.message;
      }
    } catch (err) {
      document.getElementById("loginError").textContent =
        "Error de conexión con el servidor.";
      console.error("Error en el login:", err);
    }
  });
}

// ============================
// 🚪 LOGOUT
// ============================
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("usuario");
    window.location.href = "login.html";
  });
}

  // ============================
  // 📅 FORMULARIO DE SOLICITAR VACACIONES
  // ============================
  const solicitarBtn = document.getElementById("solicitar");
  if (solicitarBtn) {
    solicitarBtn.addEventListener("click", (e) => {
      e.preventDefault();
      mainContent.innerHTML = `
        <h2>Solicitar Vacaciones</h2>
        <form id="vacacionesForm" class="formulario">
          <div class="input-group">
            <label for="fechaInicio">Fecha de inicio</label>
            <input type="date" id="fechaInicio" required>
          </div>

          <div class="input-group">
            <label for="fechaFin">Fecha de finalización</label>
            <input type="date" id="fechaFin" required>
          </div>

          <div class="input-group">
            <label for="motivo">Motivo</label>
            <textarea id="motivo" rows="4" placeholder="Motivo de la solicitud" required></textarea>
          </div>

          <button type="submit" class="btn">Enviar solicitud</button>
          <p id="msgVacaciones"></p>
        </form>
      `;

      const vacacionesForm = document.getElementById("vacacionesForm");
      const msg = document.getElementById("msgVacaciones");

      vacacionesForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const inicio = document.getElementById("fechaInicio").value;
        const fin = document.getElementById("fechaFin").value;
        const motivo = document.getElementById("motivo").value;
        const usuario = JSON.parse(localStorage.getItem("usuario"));

        if (!usuario) {
          msg.textContent = "Debés iniciar sesión.";
          msg.style.color = "red";
          return;
        }

        // Validación de fechas
        if (new Date(inicio) > new Date(fin)) {
          msg.textContent = "⚠️ La fecha de inicio no puede ser posterior a la de fin.";
          msg.style.color = "red";
          return;
        }

        try {
          const response = await fetch("http://localhost:4000/api/solicitudes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
            empleado_id: usuario.id,
            fecha_desde: inicio,
            fecha_hasta: fin,
            dias: Math.ceil(
                (new Date(fin) - new Date(inicio)) / (1000 * 60 * 60 * 24)
            ) + 1,
            motivo,
            contacto: usuario.email,
            observaciones: ""
            }),
          });

          const data = await response.json();

          if (response.ok) {
            msg.textContent = "✅ Solicitud enviada correctamente.";
            msg.style.color = "green";
            vacacionesForm.reset();
          } else {
            msg.textContent = data.message;
            msg.style.color = "red";
          }
        } catch (err) {
          msg.textContent = "Error de conexión con el servidor.";
          msg.style.color = "red";
        }
      });
    });
  }

    // ============================
    // 📋 VER MIS SOLICITUDES
    // ============================
    const misSolicitudesBtn = document.getElementById("misSolicitudes");
    if (misSolicitudesBtn) {
    misSolicitudesBtn.addEventListener("click", async (e) => {
        e.preventDefault();

        const usuario = JSON.parse(localStorage.getItem("usuario"));
        if (!usuario) {
        mainContent.innerHTML = `<p style="color:red;">Debés iniciar sesión para ver tus solicitudes.</p>`;
        return;
        }

        try {
        const response = await fetch("http://localhost:4000/api/solicitudes");
        const solicitudes = await response.json();

        const misSolicitudes = solicitudes.filter(
            (s) => s.empleado_id === usuario.id
        );

        // Construimos el HTML principal
        let html = `<h2>Mis Solicitudes</h2>`;

        // Buscar la última solicitud del usuario y mostrar notificación
        const ultima = misSolicitudes[misSolicitudes.length - 1];
        if (ultima) {
            if (ultima.estado === "Aprobada") {
            html += `<div class="notificacion" style="background:#d4edda;color:#155724;border-left:6px solid #28a745;padding:10px;border-radius:8px;margin-bottom:15px;font-weight:600;">
                        ✅ Tu última solicitud fue aprobada.
                    </div>`;
            } else if (ultima.estado === "Rechazada") {
            html += `<div class="notificacion" style="background:#f8d7da;color:#721c24;border-left:6px solid #dc3545;padding:10px;border-radius:8px;margin-bottom:15px;font-weight:600;">
                        ❌ Tu última solicitud fue rechazada.
                    </div>`;
            } else {
            html += `<div class="notificacion" style="background:#fff3cd;color:#856404;border-left:6px solid #ffc107;padding:10px;border-radius:8px;margin-bottom:15px;font-weight:600;">
                        ⏳ Tu última solicitud está pendiente de revisión.
                    </div>`;
            }
        }

        // Tabla de solicitudes
        html += `
            <table class="tabla-solicitudes">
            <thead>
                <tr>
                <th>Inicio</th>
                <th>Fin</th>
                <th>Motivo</th>
                <th>Estado</th>
                <th>Fecha de Solicitud</th>
                </tr>
            </thead>
            <tbody>
        `;

        if (misSolicitudes.length === 0) {
            html += `<tr><td colspan="5">No tenés solicitudes registradas</td></tr>`;
        } else {
            misSolicitudes.forEach((s) => {
            const inicio = new Date(s.fecha_desde).toLocaleDateString("es-AR");
            const fin = new Date(s.fecha_hasta).toLocaleDateString("es-AR");
            const fechaSolicitud = new Date(s.fecha_solicitud).toLocaleDateString("es-AR");

            html += `
                <tr>
                <td>${inicio}</td>
                <td>${fin}</td>
                <td>${s.motivo}</td>
                <td>${s.estado}</td>
                <td>${fechaSolicitud}</td>
                </tr>
            `;
            });
        }

        html += `</tbody></table>`;
        mainContent.innerHTML = html;
        } catch (error) {
        mainContent.innerHTML = `<p style="color:red;">Error al cargar solicitudes.</p>`;
        console.error(error);
        }
    });
    }

});
