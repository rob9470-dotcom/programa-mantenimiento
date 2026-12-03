// =====================================================
// APLICACIÓN PRINCIPAL - Programa de Mantenimiento EMAPA
// =====================================================

let currentUser = null;
let estadoActividades = null;
let currentActividad = null; // { equipoId, anio, mes, tipo }
let archivosTemp = [];       // base64 de fotos o PDFs

// ---------- INICIALIZACIÓN ----------
document.addEventListener('DOMContentLoaded', () => {
  // Reiniciar estado con la regla correcta: cumplido hasta OCTUBRE 2026
  estadoActividades = inicializarEstado();
  guardarEstado();

  const hoy = new Date().toISOString().split('T')[0];
  if (document.getElementById('regFecha')) {
    document.getElementById('regFecha').value = hoy;
  }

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

  // Configurar zona de archivos según el tipo
  const labelArchivo = document.getElementById('labelArchivo');
  const textoArchivo = document.getElementById('textoArchivo');
  const inputArchivo = document.getElementById('regArchivo');

  if (tipo.includes('V')) {
    labelArchivo.textContent = 'PDF de la Verificación';
    textoArchivo.innerHTML = '📄 Clic para subir el PDF de la Verificación';
    inputArchivo.accept = '.pdf,application/pdf';
    inputArchivo.multiple = false;
  } else if (tipo.includes('C')) {
    labelArchivo.textContent = 'Certificado de Calibración (PDF)';
    textoArchivo.innerHTML = '📄 Clic para subir el Certificado de Calibración';
    inputArchivo.accept = '.pdf,application/pdf,image/*';
    inputArchivo.multiple = false;
  } else {
    // Mantenimiento
    labelArchivo.textContent = 'Fotografías del mantenimiento';
    textoArchivo.innerHTML = '📷 Clic para subir fotografías';
    inputArchivo.accept = 'image/*';
    inputArchivo.multiple = true;
  }

  // Prellenar campos
  document.getElementById('regResponsable').value = currentUser.name;
  document.getElementById('regFecha').value = new Date().toISOString().split('T')[0];
  document.getElementById('regDescripcion').value = '';
  document.getElementById('regMateriales').value = '';
  document.getElementById('regObservaciones').value = '';
  document.getElementById('previewContainer').innerHTML = '';
  archivosTemp = [];

  // Historial de este periodo
  renderHistorial(cell.registros || []);

  // Botón guardar solo para admin
  const btnGuardar = document.getElementById('btnGuardar');
  btnGuardar.style.display = currentUser.role === 'guest' ? 'none' : 'inline-flex';

  document.getElementById('modalActividad').classList.add('active');
}

// ---------- PREVIEW ARCHIVOS ----------
function previewArchivo(input) {
  const cont = document.getElementById('previewContainer');
  cont.innerHTML = '';
  archivosTemp = [];

  Array.from(input.files).forEach(file => {
    const reader = new FileReader();
    reader.onload = e => {
      archivosTemp.push({
        name: file.name,
        type: file.type,
        data: e.target.result
      });

      if (file.type.startsWith('image/')) {
        const img = document.createElement('img');
        img.src = e.target.result;
        img.className = 'preview-img';
        cont.appendChild(img);
      } else {
        const p = document.createElement('p');
        p.innerHTML = `📄 <strong>${file.name}</strong> cargado correctamente`;
        p.style.marginTop = '0.5rem';
        cont.appendChild(p);
      }
    };
    reader.readAsDataURL(file);
  });
}

// ---------- GUARDAR ACTIVIDAD ----------
function guardarActividad() {
  if (!currentActividad || currentUser.role === 'guest') return;

  const { equipoId, anio, mes, tipo } = currentActividad;
  const cell = estadoActividades[equipoId][anio][mes];
  const eq = EQUIPOS.find(e => e.id === equipoId);

  const registro = {
    fecha: document.getElementById('regFecha').value || new Date().toISOString().split('T')[0],
    descripcion: document.getElementById('regDescripcion').value || `${tipo} realizado`,
    materiales: document.getElementById('regMateriales').value,
    observaciones: document.getElementById('regObservaciones').value,
    responsable: document.getElementById('regResponsable').value || currentUser.name,
    tipo_actividad: tipo,
    archivos: [...archivosTemp]
  };

  cell.registros.push(registro);
  cell.estado = 'completado';
  guardarEstado();

  // Simular correo
  console.log('--- CORREO ENVIADO a rcampana@emapa.gob.ec ---');
  console.log(`Asunto: [EMAPA] ${tipo} registrado - ${eq.nombre}`);
  console.log(`Equipo: ${eq.nombre} (${eq.codigo}) | Periodo: ${MESES[mes-1].completo} ${anio}`);
  console.log(`Realizado por: ${registro.responsable} | Fecha: ${registro.fecha}`);

  cerrarModal('modalActividad');
  renderMatrix();
  alert('✅ Actividad registrada correctamente.\nSe ha notificado a rcampana@emapa.gob.ec');
}

// ---------- HISTORIAL ----------
function renderHistorial(registros) {
  const cont = document.getElementById('historialLista');
  if (!registros || registros.length === 0) {
    cont.innerHTML = '<p style="color:#6b7280;font-size:0.9rem;">Sin registros aún para este periodo.</p>';
    return;
  }

  cont.innerHTML = registros.map(r => {
    let archivosHtml = '';
    if (r.archivos && r.archivos.length) {
      archivosHtml = '<div style="margin-top:0.5rem;">';
      r.archivos.forEach(a => {
        if (a.type && a.type.startsWith('image/')) {
          archivosHtml += `<img src="${a.data}" class="preview-img" style="max-height:90px;margin-right:6px;">`;
        } else {
          archivosHtml += `<a href="${a.data}" target="_blank" style="display:inline-block;margin-right:8px;">📄 ${a.name || 'Documento'}</a>`;
        }
      });
      archivosHtml += '</div>';
    }

    return `
      <div class="history-item">
        <div class="meta"><strong>${r.fecha}</strong> — ${r.responsable || ''} 
          <span style="background:#e0e7ff;color:#3730a3;padding:1px 6px;border-radius:4px;font-size:0.75rem;margin-left:6px;">${r.tipo_actividad || ''}</span>
        </div>
        <div><strong>Descripción:</strong> ${r.descripcion || '-'}</div>
        ${r.materiales ? `<div><strong>Materiales:</strong> ${r.materiales}</div>` : ''}
        ${r.observaciones ? `<div><strong>Observaciones:</strong> ${r.observaciones}</div>` : ''}
        ${archivosHtml}
      </div>
    `;
  }).join('');
}

// ---------- HOJA DE VIDA ----------
function abrirHojaVida(equipoId) {
  const eq = EQUIPOS.find(e => e.id === equipoId);
  window._hojaVidaEq = eq;

  let html = `
    <div id="contenidoHojaVida" style="border:2px solid #0f4c81;padding:1.25rem;border-radius:8px;">
      <h3 style="text-align:center;color:#0f4c81;margin-bottom:0.3rem;">REGISTRO HOJA DE VIDA Y MANTENIMIENTO DE EQUIPOS</h3>
      <p style="text-align:center;font-size:0.85rem;margin-bottom:1.25rem;">RG-GC-AYM-12-N713.7152-00</p>
      
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.6rem;font-size:0.9rem;margin-bottom:1.2rem;">
        <div><strong>NOMBRE DEL EQUIPO:</strong> ${eq.nombre}</div>
        <div><strong>CÓDIGO INTERNO:</strong> ${eq.codigo}</div>
        <div><strong>LOCALIZACIÓN:</strong> ${eq.ubicacion}</div>
        <div><strong>RESPONSABLE:</strong> ${eq.responsable}</div>
        <div><strong>CATEGORÍA:</strong> ${eq.categoria}</div>
        <div><strong>FRECUENCIA MANT.:</strong> ${eq.frecuencia_mant}</div>
      </div>

      <h4 style="margin:1.2rem 0 0.6rem;color:#0f4c81;border-bottom:1px solid #e5e7eb;padding-bottom:4px;">
        HISTORIAL: MANTENIMIENTO, VERIFICACIÓN Y CALIBRACIÓN
      </h4>
      <table style="width:100%;border-collapse:collapse;font-size:0.8rem;">
        <thead>
          <tr style="background:#0f4c81;color:white;">
            <th style="padding:0.45rem;border:1px solid #ccc;">Fecha</th>
            <th style="padding:0.45rem;border:1px solid #ccc;">Tipo</th>
            <th style="padding:0.45rem;border:1px solid #ccc;">Descripción</th>
            <th style="padding:0.45rem;border:1px solid #ccc;">Materiales</th>
            <th style="padding:0.45rem;border:1px solid #ccc;">Observaciones</th>
            <th style="padding:0.45rem;border:1px solid #ccc;">Responsable</th>
          </tr>
        </thead>
        <tbody>
  `;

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
    html += `<tr><td colspan="6" style="padding:1rem;text-align:center;color:#6b7280;">Sin registros de historial</td></tr>`;
  } else {
    todos.sort((a,b) => (b.fecha || '').localeCompare(a.fecha || ''));
    todos.forEach(r => {
      html += `<tr>
        <td style="padding:0.35rem;border:1px solid #e5e7eb;">${r.fecha || '-'}</td>
        <td style="padding:0.35rem;border:1px solid #e5e7eb;font-weight:600;">${r.tipo_actividad || '-'}</td>
        <td style="padding:0.35rem;border:1px solid #e5e7eb;">${r.descripcion || '-'}</td>
        <td style="padding:0.35rem;border:1px solid #e5e7eb;">${r.materiales || '-'}</td>
        <td style="padding:0.35rem;border:1px solid #e5e7eb;">${r.observaciones || '-'}</td>
        <td style="padding:0.35rem;border:1px solid #e5e7eb;">${r.responsable || '-'}</td>
      </tr>`;
    });
  }

  html += `</tbody></table></div>`;
  document.getElementById('hojaVidaContent').innerHTML = html;
  document.getElementById('modalHojaVida').classList.add('active');
}

// ---------- IMPRIMIR HOJA DE VIDA ----------
function imprimirHojaVida() {
  const contenido = document.getElementById('contenidoHojaVida').innerHTML;
  const eq = window._hojaVidaEq;

  const win = window.open('', '_blank');
  win.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Hoja de Vida - ${eq.nombre}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; font-size: 12px; }
        h3 { color: #0f4c81; text-align: center; }
        table { width: 100%; border-collapse: collapse; margin-top: 12px; }
        th { background: #0f4c81; color: white; padding: 6px; border: 1px solid #ccc; }
        td { padding: 5px; border: 1px solid #ccc; }
        @media print { body { padding: 0; } }
      </style>
    </head>
    <body>
      ${contenido}
      <p style="margin-top:30px;font-size:10px;color:#666;">
        Documento generado el ${new Date().toLocaleString('es')} — Programa de Mantenimiento EMAPA
      </p>
    </body>
    </html>
  `);
  win.document.close();
  setTimeout(() => win.print(), 300);
}

// ---------- PLANIFICACIÓN / PDF ----------
function mostrarPlanificacion() {
  if (currentUser.role !== 'admin') return;
  document.getElementById('modalPlan').classList.add('active');
}

function generarPDFPlan() {
  const elaborado = document.getElementById('planElaborado').value;
  const revisado = document.getElementById('planRevisado').value;
  const aprobado = document.getElementById('planAprobado').value;

  let filas = '';
  EQUIPOS.forEach(eq => {
    const prog2027 = eq.programacion[2025] || {};
    const prog2028 = eq.programacion[2026] || {};
    
    filas += `<tr>
      <td style="text-align:left;padding:4px 6px;border:1px solid #999;">${eq.nombre}</td>
      <td style="padding:4px;border:1px solid #999;font-size:10px;">${eq.codigo}</td>
      <td style="padding:4px;border:1px solid #999;">${eq.frecuencia_mant}</td>`;
    
    for (let m = 1; m <= 12; m++) {
      filas += `<td style="padding:3px;border:1px solid #999;font-size:10px;text-align:center;">${prog2027[m] || ''}</td>`;
    }
    for (let m = 1; m <= 12; m++) {
      filas += `<td style="padding:3px;border:1px solid #999;font-size:10px;text-align:center;">${prog2028[m] || ''}</td>`;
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
      <p style="text-align:center;font-size:10px;">Generado: ${new Date().toLocaleDateString('es')}</p>
      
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
        <div class="firma"><div class="linea">Elaborado por<br><strong>${elaborado}</strong></div></div>
        <div class="firma"><div class="linea">Revisado por<br><strong>${revisado}</strong></div></div>
        <div class="firma"><div class="linea">Aprobado por<br><strong>${aprobado}</strong></div></div>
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

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
  }
});
