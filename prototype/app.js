const ROLE_META = {
  usuario: {
    label: "Usuario (Ciudadano digital · Vecino / Comercio)",
    summary:
      "Rol de ciudadano digital: crea reportes objetivos con evidencia, confirma incidencias (\"También me afecta\") y da seguimiento."
  },
  moderador: {
    label: "Moderador (Comunidad virtual · Comité de Convivencia)",
    summary:
      "Moderador de comunidad virtual: valida normas de uso, emite avisos preventivos y oculta reportes ofensivos o duplicados."
  },
  supervisor: {
    label: "Supervisor (Enlace Municipal / Cuadrilla)",
    summary:
      "Rol instrumental operativo: atiende en campo, actualiza el estado (En proceso → Resuelto) y documenta cierres verificables."
  },
  administrador: {
    label: "Administrador (Mesa Directiva / Gobernanza)",
    summary:
      "Garantiza la gobernanza y rendición de cuentas: audita la bitácora, resuelve apelaciones y respalda la moderación."
  }
};

const STORAGE_KEY = "vecired_prototype_state_v1";

const DEFAULT_REPORTS = [
  {
    id: 1,
    title: "Luminaria apagada en esquina del Parque Central",
    category: "Alumbrado",
    location: "Calle Las Flores esq. Blvd. Central",
    urgency: "Alta",
    status: "En proceso",
    description:
      "La lámpara del poste #14 lleva cuatro noches sin encender. Dificulta el paso seguro de familias y adultos mayores.",
    photo: "Foto adjunta: poste14_noche.jpg",
    author: "Vecina Laura M.",
    supports: 14,
    supportedByMe: false,
    techNote: "Cuadrilla de alumbrado programada para reemplazo de fotocelda.",
    x: 34,
    y: 66
  },
  {
    id: 2,
    title: "Bache profundo frente a Escuela Primaria",
    category: "Baches",
    location: "Av. Reforma Norte #210",
    urgency: "Alta",
    status: "En revisión",
    description:
      "Con las lluvias recientes se abrió un bache amplio en el carril derecho; ya provocó ponchaduras y frenados bruscos.",
    photo: "Foto adjunta: bache_reforma.jpg",
    author: "Comité Escolar",
    supports: 22,
    supportedByMe: false,
    techNote: "En validación por Obras Públicas para bacheo en frío.",
    x: 24,
    y: 28
  },
  {
    id: 3,
    title: "Fuga de agua limpia en toma domiciliaria",
    category: "Agua",
    location: "Calle Nogales #48",
    urgency: "Media",
    status: "Resuelto",
    description:
      "Se filtraba agua constantemente hacia la banqueta desde la caja de registro exterior.",
    photo: "Foto adjunta: fuga_nogales.jpg",
    author: "Vecino Carlos R.",
    supports: 9,
    supportedByMe: false,
    techNote: "Reparación concluida por cuadrilla de agua potable; se adjuntó evidencia de sello nuevo.",
    x: 72,
    y: 48
  },
  {
    id: 4,
    title: "Acumulación de basura en esquina de mercado local",
    category: "Basura",
    location: "Calle Las Flores y Calle Nogales",
    urgency: "Media",
    status: "Recibido",
    description:
      "Se dejaron bolsas fuera del horario de recolección; se solicita apoyo para retiro y recordatorio vecinal de horarios.",
    photo: "Foto adjunta: esquina_residuos.jpg",
    author: "Tienda La Esperanza",
    supports: 6,
    supportedByMe: false,
    techNote: "Pendiente de validación por Moderador y programación de ruta.",
    x: 72,
    y: 69
  }
];

const DEFAULT_AUDIT_LOG = [
  "Hace 1 h · [Supervisor] Actualizó reporte #3 a 'Resuelto' con evidencia de reparación.",
  "Hace 3 h · [Moderador] Aprobó reporte #2 por cumplir normas de privacidad y lenguaje respetuoso.",
  "Ayer · [Supervisor] Cambió reporte #1 a 'En proceso' y asignó cuadrilla de alumbrado.",
  "Ayer · [Administrador] Verificó bitácora semanal del Comité Vecinal sin incidentes."
];

function createDefaultState() {
  return {
    role: "usuario",
    selectedId: null,
    reports: DEFAULT_REPORTS.map((r) => ({ ...r })),
    auditLog: [...DEFAULT_AUDIT_LOG]
  };
}

function loadState() {
  const fallback = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.reports) || !Array.isArray(parsed.auditLog)) {
      return fallback;
    }
    return {
      role: ROLE_META[parsed.role] ? parsed.role : "usuario",
      selectedId: null,
      reports: parsed.reports,
      auditLog: parsed.auditLog
    };
  } catch {
    return fallback;
  }
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        role: state.role,
        reports: state.reports,
        auditLog: state.auditLog
      })
    );
  } catch {
    // Ignorar si el navegador bloquea localStorage en modo privado estricto
  }
}

const state = loadState();

const els = {
  roleSelect: document.getElementById("roleSelect"),
  rolePill: document.getElementById("rolePill"),
  roleSummary: document.getElementById("roleSummary"),
  roleReportHint: document.getElementById("roleReportHint"),
  submitReportBtn: document.getElementById("submitReportBtn"),
  statsGrid: document.getElementById("statsGrid"),
  mapCanvas: document.getElementById("mapCanvas"),
  reportsList: document.getElementById("reportsList"),
  filterCategory: document.getElementById("filterCategory"),
  filterStatus: document.getElementById("filterStatus"),
  filterSearch: document.getElementById("filterSearch"),
  reportForm: document.getElementById("reportForm"),
  auditLogList: document.getElementById("auditLogList"),
  resetDemoBtn: document.getElementById("resetDemoBtn"),
  toast: document.getElementById("toast")
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  setTimeout(() => els.toast.classList.remove("show"), 2800);
}

function addAudit(actorRole, text) {
  const now = new Date().toLocaleTimeString("es-SV", { hour: "2-digit", minute: "2-digit" });
  state.auditLog.unshift(`${now} · [${actorRole}] ${text}`);
  saveState();
  renderAudit();
}

function persistAndRender() {
  saveState();
  renderAll();
}

function updateRoleUI() {
  const meta = ROLE_META[state.role];
  els.rolePill.textContent = `Rol activo: ${meta.label.split(" ")[0]}`;
  els.roleSummary.textContent = meta.summary;

  if (state.role === "supervisor") {
    els.submitReportBtn.disabled = true;
    els.roleReportHint.textContent = "El rol Supervisor atiende reportes; cambia a Usuario o Moderador para publicar uno nuevo.";
  } else {
    els.submitReportBtn.disabled = false;
    els.roleReportHint.textContent = "El reporte se enviará cumpliendo las normas de convivencia.";
  }

  renderAll();
}

function getFilteredReports() {
  const cat = els.filterCategory.value;
  const st = els.filterStatus.value;
  const q = els.filterSearch.value.trim().toLowerCase();

  return state.reports.filter((r) => {
    if (r.status === "Oculto" && state.role === "usuario" && st !== "Oculto") return false;
    if (cat !== "todas" && r.category !== cat) return false;
    if (st !== "todos" && r.status !== st) return false;
    if (q && !`${r.title} ${r.location} ${r.description}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

function renderStats() {
  const visible = state.reports.filter((r) => r.status !== "Oculto");
  const resolved = visible.filter((r) => r.status === "Resuelto").length;
  const inProgress = visible.filter((r) => r.status === "En proceso" || r.status === "En revisión").length;
  const supports = visible.reduce((acc, r) => acc + r.supports, 0);

  els.statsGrid.innerHTML = `
    <div class="stat-box"><div class="stat-value">${visible.length}</div><div class="stat-label">Reportes activos</div></div>
    <div class="stat-box"><div class="stat-value">${inProgress}</div><div class="stat-label">En revisión / proceso</div></div>
    <div class="stat-box"><div class="stat-value">${resolved}</div><div class="stat-label">Problemas resueltos</div></div>
    <div class="stat-box"><div class="stat-value">${supports}</div><div class="stat-label">Confirmaciones vecinales</div></div>
  `;
}

function renderMap(list) {
  els.mapCanvas.querySelectorAll(".map-pin").forEach((n) => n.remove());

  list.forEach((r) => {
    const pin = document.createElement("button");
    pin.type = "button";
    let cls = "pin-pending";
    if (r.status === "En proceso") cls = "pin-progress";
    if (r.status === "Resuelto") cls = "pin-done";
    if (r.status === "Oculto") cls = "pin-hidden";

    pin.className = `map-pin ${cls} ${state.selectedId === r.id ? "selected" : ""}`;
    pin.style.left = `${r.x}%`;
    pin.style.top = `${r.y}%`;
    pin.textContent = r.id;
    pin.title = `#${r.id} ${r.title} (${r.status})`;
    pin.addEventListener("click", () => {
      state.selectedId = r.id;
      renderAll();
      const card = document.getElementById(`report-${r.id}`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    els.mapCanvas.appendChild(pin);
  });
}

function renderReports(list) {
  if (!list.length) {
    els.reportsList.innerHTML = `<div class="card"><p class="muted">No hay reportes que coincidan con los filtros seleccionados.</p></div>`;
    return;
  }

  els.reportsList.innerHTML = "";
  list.forEach((r) => {
    const card = document.createElement("article");
    card.id = `report-${r.id}`;
    card.className = `report-card ${state.selectedId === r.id ? "highlighted" : ""}`;

    card.innerHTML = `
      <div class="report-top">
        <h3 class="report-title">#${r.id} · ${escapeHtml(r.title)}</h3>
        <div class="badges-row">
          <span class="badge">${escapeHtml(r.category)}</span>
          <span class="badge status-${escapeHtml(r.status)}">${escapeHtml(r.status)}</span>
        </div>
      </div>
      <div class="report-meta">
        <span>Ubicación: <strong>${escapeHtml(r.location)}</strong></span>
        <span>Urgencia: <strong>${escapeHtml(r.urgency)}</strong></span>
        <span>Autor: ${escapeHtml(r.author)}</span>
        <span>${escapeHtml(r.photo)}</span>
      </div>
      <p>${escapeHtml(r.description)}</p>
      <div class="tech-note"><strong>Seguimiento:</strong> ${escapeHtml(r.techNote)}</div>
      <div class="report-actions" data-id="${r.id}"></div>
    `;

    const actionsEl = card.querySelector(".report-actions");

    if (state.role === "usuario" || state.role === "moderador") {
      const supBtn = document.createElement("button");
      supBtn.className = `btn ${r.supportedByMe ? "btn-primary" : ""}`;
      supBtn.textContent = `${r.supportedByMe ? "Confirmado" : "También me afecta"} (${r.supports})`;
      supBtn.onclick = () => {
        r.supportedByMe = !r.supportedByMe;
        r.supports += r.supportedByMe ? 1 : -1;
        showToast(r.supportedByMe ? "Sumaste tu apoyo al reporte." : "Retiraste tu confirmación.");
        persistAndRender();
      };
      actionsEl.appendChild(supBtn);
    } else {
      const countBadge = document.createElement("span");
      countBadge.className = "badge";
      countBadge.textContent = `Apoyos vecinales: ${r.supports}`;
      actionsEl.appendChild(countBadge);
    }

    if (state.role === "moderador" || state.role === "administrador") {
      const approveBtn = document.createElement("button");
      approveBtn.className = "btn";
      approveBtn.textContent = r.status === "Oculto" ? "Restaurar reporte" : "Validar normas (En revisión)";
      approveBtn.onclick = () => {
        r.status = "En revisión";
        addAudit(ROLE_META[state.role].label.split(" ")[0], `Validó el reporte #${r.id} conforme al reglamento.`);
        showToast(`Reporte #${r.id} validado.`);
        persistAndRender();
      };
      actionsEl.appendChild(approveBtn);

      const warnBtn = document.createElement("button");
      warnBtn.className = "btn";
      warnBtn.textContent = "Emitir aviso preventivo";
      warnBtn.onclick = () => {
        r.techNote = "Aviso preventivo (Nivel 1): se solicitó mantener lenguaje objetivo y respetar normas de convivencia.";
        addAudit(ROLE_META[state.role].label.split(" ")[0], `Emitió aviso educativo preventivo en el reporte #${r.id}.`);
        showToast(`Aviso preventivo registrado en reporte #${r.id}.`);
        persistAndRender();
      };
      actionsEl.appendChild(warnBtn);

      if (r.status !== "Oculto") {
        const hideBtn = document.createElement("button");
        hideBtn.className = "btn btn-warn";
        hideBtn.textContent = "Ocultar por norma/duplicado";
        hideBtn.onclick = () => {
          r.status = "Oculto";
          r.techNote = "Publicación ocultada temporalmente por Moderación (revisión de normas o duplicidad).";
          addAudit(ROLE_META[state.role].label.split(" ")[0], `Ocultó el reporte #${r.id} por infracción o duplicidad.`);
          showToast(`Reporte #${r.id} ocultado por moderación.`);
          persistAndRender();
        };
        actionsEl.appendChild(hideBtn);
      }
    }

    if (state.role === "supervisor") {
      const progressBtn = document.createElement("button");
      progressBtn.className = "btn";
      progressBtn.textContent = "Marcar En proceso";
      progressBtn.onclick = () => {
        r.status = "En proceso";
        r.techNote = "Cuadrilla asignada en campo atendiendo la incidencia.";
        addAudit("Supervisor", `Cambió el reporte #${r.id} a 'En proceso'.`);
        showToast(`Reporte #${r.id} marcado En proceso.`);
        persistAndRender();
      };

      const doneBtn = document.createElement("button");
      doneBtn.className = "btn btn-primary";
      doneBtn.textContent = "Marcar Resuelto con evidencia";
      doneBtn.onclick = () => {
        r.status = "Resuelto";
        r.techNote = "Incidencia atendida y cerrada con fotografía verificable de solución.";
        addAudit("Supervisor", `Cerró el reporte #${r.id} como 'Resuelto' con evidencia.`);
        showToast(`Reporte #${r.id} marcado como Resuelto.`);
        persistAndRender();
      };

      actionsEl.appendChild(progressBtn);
      actionsEl.appendChild(doneBtn);
    }

    if (state.role === "administrador") {
      const delBtn = document.createElement("button");
      delBtn.className = "btn btn-danger";
      delBtn.textContent = "Archivar / Resolver apelación";
      delBtn.onclick = () => {
        addAudit("Administrador", `Revisó apelación y auditó historial del reporte #${r.id}.`);
        showToast(`Auditoría registrada para reporte #${r.id}.`);
      };
      actionsEl.appendChild(delBtn);
    }

    els.reportsList.appendChild(card);
  });
}

function renderAudit() {
  els.auditLogList.innerHTML = state.auditLog.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

function renderAll() {
  const filtered = getFilteredReports();
  renderStats();
  renderMap(filtered);
  renderReports(filtered);
  renderAudit();
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

els.roleSelect.addEventListener("change", (e) => {
  state.role = e.target.value;
  saveState();
  updateRoleUI();
});

[els.filterCategory, els.filterStatus, els.filterSearch].forEach((el) => {
  el.addEventListener("input", renderAll);
});

els.reportForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (state.role === "supervisor") return;

  const newId = state.reports.length ? Math.max(...state.reports.map((r) => r.id)) + 1 : 1;
  const newReport = {
    id: newId,
    title: document.getElementById("repTitle").value.trim(),
    category: document.getElementById("repCategory").value,
    location: document.getElementById("repLocation").value.trim(),
    urgency: document.getElementById("repUrgency").value,
    status: "Recibido",
    description: document.getElementById("repDesc").value.trim(),
    photo: document.getElementById("repPhoto").value,
    author: `${ROLE_META[state.role].label.split(" ")[0]} (Demo)`,
    supports: 1,
    supportedByMe: true,
    techNote: "Recibido en el sistema; pendiente de revisión de normas y asignación.",
    x: Math.floor(20 + Math.random() * 65),
    y: Math.floor(20 + Math.random() * 65)
  };

  state.reports.unshift(newReport);
  state.selectedId = newId;
  addAudit(ROLE_META[state.role].label.split(" ")[0], `Publicó nuevo reporte #${newId}: "${newReport.title}".`);
  els.reportForm.reset();
  document.querySelector('.tab-btn[data-tab="dashboard"]').click();
  showToast(`Reporte #${newId} publicado y guardado localmente.`);
  persistAndRender();
});

if (els.resetDemoBtn) {
  els.resetDemoBtn.addEventListener("click", () => {
    const fresh = createDefaultState();
    state.role = fresh.role;
    state.selectedId = null;
    state.reports = fresh.reports;
    state.auditLog = fresh.auditLog;
    els.roleSelect.value = state.role;
    saveState();
    updateRoleUI();
    showToast("Datos de demostración restablecidos.");
  });
}

els.roleSelect.value = state.role;
updateRoleUI();
