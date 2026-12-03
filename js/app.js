// =====================================================
// APLICACIÓN PRINCIPAL - Programa de Mantenimiento EMAPA
// =====================================================

let currentUser = null;
let estadoActividades = null;
let currentActividad = null; // { equipoId, anio, mes, tipo }
let fotosTemp = [];
let certTemp = null;

// ---------- INICIALIZACIÓN ----------
document.addEventListener('DOMContentLoaded', () => {
  // Cargar estado desde localStorage o inicializar
  const saved = localStorage.getItem('emapa_estado');
  if (saved) {
    estadoActividades = JSON.parse(saved);
  } else {
    estadoActividades = inicializarEstado();
    guardarEstado();
  }

  // Fecha por defecto = hoy
  const hoy = new Date().toISOString().split('T')[0];
  document.getElementById('regFecha').value = hoy;
  document.getElementById('verifFecha').value = hoy;
  document.getElementById('calibFecha').value = hoy;

  // Enter para login
  document.getElementById('password').addEventListener('keypress', e => {
    if (e.key === 'Enter') doLogin();
  });
});

function guardarEstado() {
  localStorage.setItem('emapa_estado', JSON.stringify(estadoActividades));
}

// ---------- LOGIN / LOGOUT ----------
function doLogin() {
  const user = document.getElementById('username').value.trim().toUpperCase();
  const pass = document.getElementById('password').value;
  const errorEl = document.getElementById('loginError');

  let found = null;
  if (user === USERS.admin.username && pass === USERS.admin.password) {
    found = USERS.admin;
  } else if (user === USERS.guest.username && pass === USERS.guest.password) {
    found = USERS.guest;
  }

  if (!found) {
    errorEl.textContent = 'Usuario o contraseña incorrectos';
    errorEl.style.display = 'block';
    return;
  }

  currentUser = found;
  errorEl.style.display = 'none';
  document.getElementById('loginPage').style.display = 'none';
  document.getElementById('appPage').style.display = 'block';

  const badge = found.role === 'admin' 
    ? `<span class="badge badge-admin">Administrador</span>` 
    : `<span class="badge badge-guest">Invitado (solo lectura)</span>`;
  document.getElementById('userDisplay').innerHTML = `${found.name} ${badge}`;

  // Ocultar botones de edición si es invitado
  if (found.role === 'guest') {
    document.getElementById('btnPlanificar').style.display = 'none';
  }

  renderDashboard();
  renderMatrix();
}

function doLogout() {
  currentUser = null;
  document.getElementById('appPage').style.display = 'none';
  document.getElementById('loginPage').style.display = 'flex';
  document.getElementById('username').value = '';
  document.getElementById('password').value = '';
}

// ---------- DASHBOARD ----------
function renderDashboard() {
  const year = document.getElementById('filterYear').value;
  let total = 0, completados = 0, pendientes = 0;

  EQUIPOS.forEach(eq => {
    const anios = year === 'all' ? [2025, 2026] : [parseInt(year)];
    anios.forEach(anio => {
      const prog = eq.programacion[anio] || {};
      Object.keys(prog).forEach(mes => {
        total++;
        const est = estadoActividades[eq.id]?.[anio]?.[mes];
        if (est && est.estado === 'completado') completados++;
        else pendientes++;
      });
    });
  });

  const pct = total > 0 ? Math.round((completados / total) * 100) : 0;

  document.getElementById('dashboardCards').innerHTML = `
    <div class="stat-card">
      <div class="label">Cumplimiento general</div>
      <div class="value ${pct >= 80 ? 'green' : pct >= 50 ? 'blue' : 'red'}">${pct}%</div>
    </div>
    <div class="stat-card">
      <div class="label">Actividades completadas</div>
      <div class="value green">${completados}</div>
    </div>
    <div class="stat-card">
      <div class="label">Actividades pendientes</div>
      <div class="value red">${pendientes}</div>
    </div>
    <div class="stat-card">
      <div class="label">Total programadas</div>
      <div class="value blue">${total}</div>
    </div>
  `;
}

// ---------- MATRIZ ----------
function renderMatrix() {
  const yearFilter = document.getElementById('filterYear').value;
  const monthFilter = document.getElementById('filterMonth').value;
  const catFilter = document.getElementById('filterCat').value;

  const anios = yearFilter === 'all' ? [2025, 2026] : [parseInt(yearFilter)];
  let mesesMostrar = MESES;
  if (monthFilter !== 'all') {
    mesesMostrar = MESES.filter(m => m.num === parseInt(monthFilter));
  }

  // Header
  let headHtml = '<tr><th rowspan="2" style="min-width:200px;">Equipo</th><th rowspan="2">Código</th>';
  anios.forEach(anio => {
    headHtml += `<th colspan="${mesesMostrar.length}">${anio}</th>`;
  });
  headHtml += '</tr><tr>';
  anios.forEach(() => {
    mesesMostrar.forEach(m => {
      headHtml += `<th>${m.nombre}</th>`;
    });
  });
  headHtml += '</tr>';
  document.getElementById('matrixHead').innerHTML = headHtml;

  // Body
  let bodyHtml = '';
  let lastCat = '';

  EQUIPOS.forEach(eq => {
    if (catFilter !== 'all' && eq.categoria !== catFilter) return;

    if (eq.categoria !== lastCat) {
      lastCat = eq.categoria;
      const colspan = 2 + (anios.length * mesesMostrar.length);
      bodyHtml += `<tr><td class="categoria-row" colspan="${colspan}">${eq.categoria}</td></tr>`;
    }

    bodyHtml += `<tr>
      <td class="equipo-nombre" onclick="abrirHojaVida('${eq.id}')">${eq.nombre}</td>
      <td class="codigo">${eq.codigo}</td>`;

    anios.forEach(anio => {
      mesesMostrar.forEach(m => {
        const cell = estadoActividades[eq.id]?.[anio]?.[m.num];
        if (cell) {
          const cls = cell.estado === 'completado' ? 'cell-done' : 'cell-pending';
          bodyHtml += `<td><div class="cell-activity ${cls}" 
            onclick="abrirActividad('${eq.id}', ${anio}, ${m.num}, '${cell.tipo}')"
            title="${cell.tipo} - ${cell.estado}">${cell.tipo}</div></td>`;
        } else {
          bodyHtml += `<td class="cell-empty"></td>`;
        }
      });
    });

    bodyHtml += '</tr>';
  });

  document.getElementById('matrixBody').innerHTML = bodyHtml;
  renderDashboard();
}

// ---------- ABRIR ACTIVIDAD ----------
function abrirActividad(equipoId, anio, mes, tipo) {
  currentActividad = { equipoId, anio, mes, tipo };
  const eq = EQUIPOS.find(e => e.id === equipoId);
  const cell = estadoActividades[equipoId][anio][mes];

  document.getElementById('modalTitle').textContent = `${tipo} — ${eq.nombre}`;
  document.getElementById('modalInfo').innerHTML = `
    <strong>Código:</strong> ${eq.codigo} &nbsp;|&nbsp; 
    <strong>Periodo:</strong> ${MESES[mes-1].completo} ${anio} &nbsp;|&nbsp;
    <strong>Estado:</strong> <span style="color:${cell.estado==='completado'?'#16a34a':'#dc2626'}">${cell.estado.toUpperCase()}</span>
  `;

  // Mostrar/ocultar tabs según tipo
  const tabVerif = document.querySelector('[data-tab="verif"]');
  const tabCalib = document.querySelector('[data-tab="calib"]');
  const tabMant = document.querySelector('[data-tab="mant"]');

  tabVerif.style.display = tipo.includes('V') ? 'block' : 'none';
  tabCalib.style.display = tipo.includes('C') ? 'block' : 'none';
  tabMant.style.display = tipo.includes('M') || tipo === 'M/V' ? 'block' : 'none';

  // Reset tabs
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  
  if (tipo.includes('M')) {
    tabMant.classList.add('active');
    document.getElementById('tab-mant').classList.add('active');
  } else if (tipo.includes('V')) {
    tabVerif.classList.add('active');
    document.getElementById('tab-verif').classList.add('active');
  } else if (tipo.includes('C')) {
    tabCalib.classList.add('active');
    document.getElementById('tab-calib').classList.add('active');
  }

  // Prellenar
  document.getElementById('regResponsable').value = currentUser.name;
  document.getElementById('calibResponsable').value = currentUser.name;
  document.getElementById('verifRealizado').value = currentUser.name;
  document.getElementById('regFecha').value = new Date().toISOString().split('T')[0];
  document.getElementById('verifFecha').value = new Date().toISOString().split('T')[0];
  document.getElementById('calibFecha').value = new Date().toISOString().split('T')[0];
  document.getElementById('regDescripcion').value = '';
  document.getElementById('regMateriales').value = '';
  document.getElementById('regObservaciones').value = '';
  document.getElementById('verifObs').value = 'EL EQUIPO ESTA DENTRO DE LOS PARAMETROS ACEPTABLES';
  document.getElementById('verifResultados').value = '';
  document.getElementById('calibDescripcion').value = '';
  document.getElementById('previewContainer').innerHTML = '';
  document.getElementById('certPreview').innerHTML = '';
  fotosTemp = [];
  certTemp = null;

  // Historial
  renderHistorial(cell.registros || []);

  // Si es invitado, deshabilitar guardado
  const btnGuardar = document.getElementById('btnGuardar');
  if (currentUser.role === 'guest') {
    btnGuardar.style.display = 'none';
  } else {
    btnGuardar.style.display = 'inline-flex';
  }

  document.getElementById('modalActividad').classList.add('active');
}

function switchTab(el, tabId) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('tab-' + tabId).classList.add('active');
}

function renderHistorial(registros) {
  const cont = document.getElementById('historialLista');
  if (!registros || registros.length === 0) {
    cont.innerHTML = '<p style="color:#6b7280;">Sin registros aún.</p>';
    return;
  }
  cont.innerHTML = registros.map((r, i) => `
    <div class="history-item">
      <div class="meta"><strong>${r.fecha}</strong> — ${r.responsable || ''}</div>
      <div><strong>Descripción:</strong> ${r.descripcion || '-'}</div>
      ${r.materiales ? `<div><strong>Materiales:</strong> ${r.materiales}</div>` : ''}
      ${r.observaciones ? `<div><strong>Observaciones:</strong> ${r.observaciones}</div>` : ''}
      ${r.estado_verif ? `<div><strong>Estado verif:</strong> ${r.estado_verif}</div>` : ''}
      ${r.fotos && r.fotos.length ? `<div style="margin-top:0.5rem;">${r.fotos.map(f => `<img src="${f}" class="preview-img" style="max-height:100px;margin-right:0.5rem;">`).join('')}</div>` : ''}
      ${r.certificado ? `<div style="margin-top:0.5rem;"><a href="${r.certificado}" target="_blank">📄 Ver certificado</a></div>` : ''}
    </div>
  `).join('');
}

// ---------- PREVIEW FOTOS / CERT ----------
function previewFotos(input) {
  const cont = document.getElementById('previewContainer');
  cont.innerHTML = '';
  fotosTemp = [];
  Array.from(input.files).forEach(file => {
    const reader = new FileReader();
    reader.onload = e => {
      fotosTemp.push(e.target.result);
      const img = document.createElement('img');
      img.src = e.target.result;
      img.className = 'preview-img';
      cont.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
}

function previewCert(input) {
  const cont = document.getElementById('certPreview');
  cont.innerHTML = '';
  if (input.files[0]) {
    const reader = new FileReader();
    reader.onload = e => {
      certTemp = e.target.result;
      if (input.files[0].type.startsWith('image/')) {
        cont.innerHTML = `<img src="${e.target.result}" class="preview-img">`;
      } else {
        cont.innerHTML = `<p>📄 ${input.files[0].name} cargado</p>`;
      }
    };
    reader.readAsDataURL(input.files[0]);
  }
}

// ---------- GUARDAR ACTIVIDAD ----------
function guardarActividad() {
  if (!currentActividad || currentUser.role === 'guest') return;

  const { equipoId, anio, mes, tipo } = currentActividad;
  const cell = estadoActividades[equipoId][anio][mes];
  const eq = EQUIPOS.find(e => e.id === equipoId);

  const registro = {
    fecha: document.getElementById('regFecha').value || new Date().toISOString().split('T')[0],
    descripcion: document.getElementById('regDescripcion').value || (tipo.includes('C') ? document.getElementById('calibDescripcion').value : ''),
    materiales: document.getElementById('regMateriales').value,
    observaciones: document.getElementById('regObservaciones').value,
    responsable: document.getElementById('regResponsable').value || currentUser.name,
    fotos: [...fotosTemp],
    certificado: certTemp,
    tipo_actividad: tipo
  };

  // Datos de verificación si aplica
  if (tipo.includes('V')) {
    registro.fecha = document.getElementById('verifFecha').value || registro.fecha;
    registro.responsable = document.getElementById('verifRealizado').value;
    registro.revisado_por = document.getElementById('verifRevisado').value;
    registro.estado_verif = document.getElementById('verifEstado').value;
    registro.observaciones = document.getElementById('verifObs').value;
    registro.resultados = document.getElementById('verifResultados').value;
  }

  // Datos de calibración
  if (tipo.includes('C')) {
    registro.fecha = document.getElementById('calibFecha').value || registro.fecha;
    registro.responsable = document.getElementById('calibResponsable').value;
    registro.descripcion = document.getElementById('calibDescripcion').value || 'Calibración de equipo';
    registro.certificado = certTemp;
  }

  cell.registros.push(registro);
  cell.estado = 'completado';
  guardarEstado();

  // Simular envío de correo
  simularCorreoRegistro(eq, anio, mes, tipo, registro);

  cerrarModal('modalActividad');
  renderMatrix();
  alert('✅ Actividad registrada correctamente.\nSe ha enviado notificación a rcampana@emapa.gob.ec');
}

function simularCorreoRegistro(eq, anio, mes, tipo, reg) {
  console.log('--- CORREO ENVIADO ---');
  console.log(`Para: rcampana@emapa.gob.ec`);
  console.log(`Asunto: [EMAPA] Actividad ${tipo} registrada - ${eq.nombre}`);
  console.log(`Equipo: ${eq.nombre} (${eq.codigo})`);
  console.log(`Periodo: ${MESES[mes-1].completo} ${anio}`);
  console.log(`Realizado por: ${reg.responsable}`);
  console.log(`Fecha: ${reg.fecha}`);
  console.log('-----------------------');
}

// ---------- HOJA DE VIDA ----------
function abrirHojaVida(equipoId) {
  const eq = EQUIPOS.find(e => e.id === equipoId);
  let html = `
    <div style="border:2px solid #0f4c81;padding:1.25rem;border-radius:8px;">
      <h3 style="text-align:center;color:#0f4c81;margin-bottom:1rem;">REGISTRO HOJA DE VIDA Y MANTENIMIENTO DE EQUIPOS</h3>
      <p style="text-align:center;font-size:0.85rem;margin-bottom:1.25rem;">RG-GC-AYM-12-N713.7152-00</p>
      
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;font-size:0.9rem;">
        <div><strong>NOMBRE DEL EQUIPO:</strong> ${eq.nombre}</div>
        <div><strong>CÓDIGO INTERNO:</strong> ${eq.codigo}</div>
        <div><strong>LOCALIZACIÓN:</strong> ${eq.ubicacion}</div>
        <div><strong>RESPONSABLE:</strong> ${eq.responsable}</div>
        <div><strong>CATEGORÍA:</strong> ${eq.categoria}</div>
        <div><strong>FRECUENCIA MANT.:</strong> ${eq.frecuencia_mant}</div>
      </div>

      <h4 style="margin:1.5rem 0 0.75rem;color:#0f4c81;">HISTORIAL: MANTENIMIENTO, CALIBRACIÓN Y REPARACIÓN</h4>
      <table style="width:100%;border-collapse:collapse;font-size:0.8rem;">
        <thead>
          <tr style="background:#0f4c81;color:white;">
            <th style="padding:0.5rem;border:1px solid #ccc;">Fecha</th>
            <th style="padding:0.5rem;border:1px solid #ccc;">Descripción</th>
            <th style="padding:0.5rem;border:1px solid #ccc;">Materiales</th>
            <th style="padding:0.5rem;border:1px solid #ccc;">Observaciones</th>
            <th style="padding:0.5rem;border:1px solid #ccc;">Responsable</th>
          </tr>
        </thead>
        <tbody>
  `;

  // Recopilar todos los registros
  let todos = [];
  [2025, 2026].forEach(anio => {
    const meses = estadoActividades[equipoId]?.[anio] || {};
    Object.keys(meses).forEach(mes => {
      (meses[mes].registros || []).forEach(r => {
        todos.push({ ...r, anio, mes });
      });
    });
  });

  if (todos.length === 0) {
    html += `<tr><td colspan="5" style="padding:1rem;text-align:center;color:#6b7280;">Sin registros de historial</td></tr>`;
  } else {
    todos.sort((a,b) => (b.fecha || '').localeCompare(a.fecha || ''));
    todos.forEach(r => {
      html += `<tr>
        <td style="padding:0.4rem;border:1px solid #e5e7eb;">${r.fecha || '-'}</td>
        <td style="padding:0.4rem;border:1px solid #e5e7eb;">${r.descripcion || '-'}</td>
        <td style="padding:0.4rem;border:1px solid #e5e7eb;">${r.materiales || '-'}</td>
        <td style="padding:0.4rem;border:1px solid #e5e7eb;">${r.observaciones || '-'}</td>
        <td style="padding:0.4rem;border:1px solid #e5e7eb;">${r.responsable || '-'}</td>
      </tr>`;
    });
  }

  html += `</tbody></table></div>`;
  document.getElementById('hojaVidaContent').innerHTML = html;
  document.getElementById('modalHojaVida').classList.add('active');
}

// ---------- PLANIFICACIÓN / PDF ----------
function mostrarPlanificacion() {
  if (currentUser.role !== 'admin') return;
  document.getElementById('modalPlan').classList.add('active');
}

function generarPDFPlan() {
  // Generar un HTML imprimible que el usuario puede guardar como PDF
  const elaborado = document.getElementById('planElaborado').value;
  const revisado = document.getElementById('planRevisado').value;
  const aprobado = document.getElementById('planAprobado').value;

  let filas = '';
  EQUIPOS.forEach(eq => {
    // Duplicar programación 2025 → 2027 y 2026 → 2028
    const prog2027 = eq.programacion[2025] || {};
    const prog2028 = eq.programacion[2026] || {};
    
    filas += `<tr>
      <td style="text-align:left;padding:4px 6px;border:1px solid #999;">${eq.nombre}</td>
      <td style="padding:4px;border:1px solid #999;font-size:10px;">${eq.codigo}</td>
      <td style="padding:4px;border:1px solid #999;">${eq.frecuencia_mant}</td>`;
    
    // 2027
    for (let m = 1; m <= 12; m++) {
      const t = prog2027[m] || '';
      filas += `<td style="padding:3px;border:1px solid #999;font-size:10px;text-align:center;">${t}</td>`;
    }
    // 2028
    for (let m = 1; m <= 12; m++) {
      const t = prog2028[m] || '';
      filas += `<td style="padding:3px;border:1px solid #999;font-size:10px;text-align:center;">${t}</td>`;
    }
    filas += '</tr>';
  });

  const mesesHeader = MESES.map(m => `<th style="padding:3px;border:1px solid #999;font-size:9px;">${m.nombre}</th>`).join('');

  const html = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><title>Programa 2027-2028</title>
    <style>
      body { font-family: Arial, sans-serif; font-size: 11px; }
      h2 { text-align: center; color: #0f4c81; }
      table { border-collapse: collapse; width: 100%; }
      th { background: #0f4c81; color: white; }
      .firmas { margin-top: 40px; display: flex; justify-content: space-around; }
      .firma { text-align: center; width: 180px; }
      .firma .linea { border-top: 1px solid #333; margin-top: 50px; padding-top: 4px; }
    </style>
    </head>
    <body>
      <h2>PROGRAMA DE MANTENIMIENTO, CALIBRACIÓN Y/O VERIFICACIÓN DE EQUIPOS</h2>
      <p style="text-align:center;">(EQUIPOS - PATRONES DE REFERENCIA) — AÑO 2027-2028</p>
      <p style="text-align:center;font-size:10px;">PG-GC-AYM-01-N713.7152-00 | Generado: ${new Date().toLocaleDateString('es')}</p>
      
      <table>
        <thead>
          <tr>
            <th rowspan="2" style="padding:4px;border:1px solid #999;">Descripción</th>
            <th rowspan="2" style="padding:4px;border:1px solid #999;">Código</th>
            <th rowspan="2" style="padding:4px;border:1px solid #999;">Frecuencia</th>
            <th colspan="12" style="padding:4px;border:1px solid #999;">2027</th>
            <th colspan="12" style="padding:4px;border:1px solid #999;">2028</th>
          </tr>
          <tr>${mesesHeader}${mesesHeader}</tr>
        </thead>
        <tbody>${filas}</tbody>
      </table>

      <p style="margin-top:12px;font-size:10px;"><strong>Leyenda:</strong> M = Mantenimiento &nbsp;|&nbsp; V = Verificación &nbsp;|&nbsp; C = Calibración</p>

      <div class="firmas">
        <div class="firma">
          <div class="linea">Elaborado por<br><strong>${elaborado}</strong></div>
        </div>
        <div class="firma">
          <div class="linea">Revisado por<br><strong>${revisado}</strong></div>
        </div>
        <div class="firma">
          <div class="linea">Aprobado por<br><strong>${aprobado}</strong></div>
        </div>
      </div>
    </body>
    </html>
  `;

  const win = window.open('', '_blank');
  win.document.write(html);
  win.document.close();
  setTimeout(() => win.print(), 400);
  cerrarModal('modalPlan');
}

// ---------- UTILIDADES ----------
function cerrarModal(id) {
  document.getElementById(id).classList.remove('active');
}

// Cerrar modal con Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
  }
});
