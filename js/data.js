// =====================================================
// DATOS DEL PROGRAMA DE MANTENIMIENTO 2025-2026
// EMAPA - Unidad de Acometidas y Medidores
// =====================================================

const USERS = {
  admin: {
    username: "RCAMPANA",
    password: "BATTOUCH",
    name: "Ing. Roberth Campaña",
    role: "admin"
  },
  guest: {
    username: "INVITADO",
    password: "INVITADO",
    name: "Usuario Invitado",
    role: "guest"
  }
};

// Lista completa de equipos basada en el Programa original
const EQUIPOS = [
  // === LABORATORIO DE MEDIDORES ===
  {
    id: "EQ01C08",
    codigo: "EQ/01/C-08",
    nombre: "Balanza (1000 lb)",
    categoria: "LABORATORIO DE MEDIDORES",
    frecuencia_mant: "semestral",
    frecuencia_verif: "semestral",
    frecuencia_calib: "anual",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    // Programación 2025-2026 (meses 1-12 = Ene-Dic)
    // M = mantenimiento, V = verificación, C = calibración
    programacion: {
      2025: { 3: "M", 9: "M/V", 12: "C" },
      2026: { 3: "M", 9: "M/V", 12: "C" }
    }
  },
  {
    id: "EQ01C09",
    codigo: "EQ/01/C-09",
    nombre: "Balanza (5000 lb)",
    categoria: "LABORATORIO DE MEDIDORES",
    frecuencia_mant: "semestral",
    frecuencia_verif: "semestral",
    frecuencia_calib: "anual",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 3: "M", 9: "M/V", 12: "C" },
      2026: { 3: "M", 9: "M/V", 12: "C" }
    }
  },
  {
    id: "EQ01C15",
    codigo: "EQ/01/C-15",
    nombre: "Rotámetro 2\"",
    categoria: "LABORATORIO DE MEDIDORES",
    frecuencia_mant: "mensual",
    frecuencia_verif: "no aplica",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 1:"M",2:"M",3:"M",4:"M",5:"M",6:"M",7:"M",8:"M",9:"M",10:"M",11:"M",12:"M" },
      2026: { 1:"M",2:"M",3:"M",4:"M",5:"M",6:"M",7:"M",8:"M",9:"M",10:"M",11:"M",12:"M" }
    }
  },
  {
    id: "EQ01C16",
    codigo: "EQ/01/C-16",
    nombre: "Rotámetro 1\"",
    categoria: "LABORATORIO DE MEDIDORES",
    frecuencia_mant: "mensual",
    frecuencia_verif: "no aplica",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 1:"M",2:"M",3:"M",4:"M",5:"M",6:"M",7:"M",8:"M",9:"M",10:"M",11:"M",12:"M" },
      2026: { 1:"M",2:"M",3:"M",4:"M",5:"M",6:"M",7:"M",8:"M",9:"M",10:"M",11:"M",12:"M" }
    }
  },
  {
    id: "EQ01C14",
    codigo: "EQ/01/C-14",
    nombre: "Rotámetro 1/2\"",
    categoria: "LABORATORIO DE MEDIDORES",
    frecuencia_mant: "mensual",
    frecuencia_verif: "no aplica",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 1:"M",2:"M",3:"M",4:"M",5:"M",6:"M",7:"M",8:"M",9:"M",10:"M",11:"M",12:"M" },
      2026: { 1:"M",2:"M",3:"M",4:"M",5:"M",6:"M",7:"M",8:"M",9:"M",10:"M",11:"M",12:"M" }
    }
  },
  {
    id: "EQ01C29",
    codigo: "EQ/01/C-29",
    nombre: "Manómetro de trabajo 1",
    categoria: "LABORATORIO DE MEDIDORES",
    frecuencia_mant: "semestral",
    frecuencia_verif: "semestral",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 4: "M/V", 10: "M/V" },
      2026: { 4: "M/V", 10: "M/V" }
    }
  },
  {
    id: "EQ01C30",
    codigo: "EQ/01/C-30",
    nombre: "Manómetro de trabajo 2",
    categoria: "LABORATORIO DE MEDIDORES",
    frecuencia_mant: "semestral",
    frecuencia_verif: "semestral",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 4: "M/V", 10: "M/V" },
      2026: { 4: "M/V", 10: "M/V" }
    }
  },
  {
    id: "EQ01C31",
    codigo: "EQ/01/C-31",
    nombre: "Manómetro de trabajo 3",
    categoria: "LABORATORIO DE MEDIDORES",
    frecuencia_mant: "semestral",
    frecuencia_verif: "semestral",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 4: "M/V", 10: "M/V" },
      2026: { 4: "M/V", 10: "M/V" }
    }
  },
  {
    id: "EQ01C32",
    codigo: "EQ/01/C-32",
    nombre: "Manómetro de trabajo 4",
    categoria: "LABORATORIO DE MEDIDORES",
    frecuencia_mant: "semestral",
    frecuencia_verif: "semestral",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 4: "M/V", 10: "M/V" },
      2026: { 4: "M/V", 10: "M/V" }
    }
  },
  {
    id: "EQ01C38",
    codigo: "EQ/01/C-38",
    nombre: "Manómetro Patrón 4\"",
    categoria: "LABORATORIO DE MEDIDORES",
    frecuencia_mant: "semestral",
    frecuencia_verif: "no aplica",
    frecuencia_calib: "cada 2 años",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 2: "M", 6: "M", 10: "M", 12: "C" },
      2026: { 2: "M", 6: "M", 10: "M", 12: "C" }
    }
  },
  {
    id: "EQ01C01",
    codigo: "EQ/01/C-01",
    nombre: "Tanque báscula duplex (40/400 lt)",
    categoria: "LABORATORIO DE MEDIDORES",
    frecuencia_mant: "semestral",
    frecuencia_verif: "no aplica",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 6: "M", 12: "M" },
      2026: { 6: "M", 12: "M" }
    }
  },
  {
    id: "EQ01C02",
    codigo: "EQ/01/C-02",
    nombre: "Tanque báscula (2000 lt)",
    categoria: "LABORATORIO DE MEDIDORES",
    frecuencia_mant: "semestral",
    frecuencia_verif: "no aplica",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 6: "M", 12: "M" },
      2026: { 6: "M", 12: "M" }
    }
  },
  // === PATRONES DE REFERENCIA ===
  {
    id: "PR03",
    codigo: "PR-03",
    nombre: "Pesa Kern de 2 kg",
    categoria: "PATRONES DE REFERENCIA",
    frecuencia_mant: "semestral",
    frecuencia_verif: "no aplica",
    frecuencia_calib: "cada 2 años",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 2: "M", 8: "M" },
      2026: { 2: "M", 8: "M", 12: "C" }
    }
  },
  {
    id: "PR04",
    codigo: "PR-04",
    nombre: "Pesa Kern de 5 kg",
    categoria: "PATRONES DE REFERENCIA",
    frecuencia_mant: "semestral",
    frecuencia_verif: "no aplica",
    frecuencia_calib: "cada 2 años",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 2: "M", 8: "M" },
      2026: { 2: "M", 8: "M", 12: "C" }
    }
  },
  {
    id: "PR05",
    codigo: "PR-05",
    nombre: "Pesa Kern de 10 kg",
    categoria: "PATRONES DE REFERENCIA",
    frecuencia_mant: "semestral",
    frecuencia_verif: "no aplica",
    frecuencia_calib: "cada 2 años",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 2: "M", 8: "M" },
      2026: { 2: "M", 8: "M", 12: "C" }
    }
  },
  {
    id: "PR06",
    codigo: "PR-06",
    nombre: "Pesa Kern de 20 kg",
    categoria: "PATRONES DE REFERENCIA",
    frecuencia_mant: "semestral",
    frecuencia_verif: "no aplica",
    frecuencia_calib: "cada 2 años",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 2: "M", 8: "M" },
      2026: { 2: "M", 8: "M", 12: "C" }
    }
  },
  // === OTRO EQUIPO ===
  {
    id: "EQ0101",
    codigo: "EQ/01/01",
    nombre: "Termohigrómetro (Control Company)",
    categoria: "OTRO EQUIPO LABORATORIO",
    frecuencia_mant: "anual",
    frecuencia_verif: "no aplica",
    frecuencia_calib: "cada 2 años",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "LAB. MEDIDORES",
    programacion: {
      2025: { 9: "M" },
      2026: { 9: "M", 12: "C" }
    }
  },
  // === EQUIPOS DE CAMPO ===
  {
    id: "MWPS11400A",
    codigo: "MWPS11/400-a",
    nombre: "Manómetro OP 400psi",
    categoria: "EQUIPOS DE MEDICIÓN DE CAMPO",
    frecuencia_mant: "cuatrimestral",
    frecuencia_verif: "cuatrimestral",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "CAMPO AYM",
    programacion: {
      2025: { 1: "M/V", 5: "M/V", 9: "M/V" },
      2026: { 1: "M/V", 5: "M/V", 9: "M/V" }
    }
  },
  {
    id: "MWPS11240B",
    codigo: "MWPS11/240-b",
    nombre: "Manómetro OP 240psi",
    categoria: "EQUIPOS DE MEDICIÓN DE CAMPO",
    frecuencia_mant: "cuatrimestral",
    frecuencia_verif: "cuatrimestral",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "CAMPO AYM",
    programacion: {
      2025: { 1: "M/V", 5: "M/V", 9: "M/V" },
      2026: { 1: "M/V", 5: "M/V", 9: "M/V" }
    }
  },
  {
    id: "MWPS11400C",
    codigo: "MWPS11/400-c",
    nombre: "Manómetro OP 400psi (c)",
    categoria: "EQUIPOS DE MEDICIÓN DE CAMPO",
    frecuencia_mant: "cuatrimestral",
    frecuencia_verif: "cuatrimestral",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "CAMPO AYM",
    programacion: {
      2025: { 1: "M/V", 5: "M/V", 9: "M/V" },
      2026: { 1: "M/V", 5: "M/V", 9: "M/V" }
    }
  },
  {
    id: "MWPS11400D",
    codigo: "MWPS11/400-d",
    nombre: "Manómetro OP 400psi (d)",
    categoria: "EQUIPOS DE MEDICIÓN DE CAMPO",
    frecuencia_mant: "cuatrimestral",
    frecuencia_verif: "cuatrimestral",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "CAMPO AYM",
    programacion: {
      2025: { 1: "M/V", 5: "M/V", 9: "M/V" },
      2026: { 1: "M/V", 5: "M/V", 9: "M/V" }
    }
  },
  {
    id: "CLSP2",
    codigo: "CLSP-2",
    nombre: "Cinta Larga 30m/100\"",
    categoria: "EQUIPOS DE MEDICIÓN DE CAMPO",
    frecuencia_mant: "cuatrimestral",
    frecuencia_verif: "cuatrimestral",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "CAMPO AYM",
    programacion: {
      2025: { 1: "M/V", 5: "M/V", 9: "M/V" },
      2026: { 1: "M/V", 5: "M/V", 9: "M/V" }
    }
  },
  {
    id: "CLSP3",
    codigo: "CLSP-3",
    nombre: "Cinta Larga 30m/100\" (3)",
    categoria: "EQUIPOS DE MEDICIÓN DE CAMPO",
    frecuencia_mant: "cuatrimestral",
    frecuencia_verif: "cuatrimestral",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "CAMPO AYM",
    programacion: {
      2025: { 1: "M/V", 5: "M/V", 9: "M/V" },
      2026: { 1: "M/V", 5: "M/V", 9: "M/V" }
    }
  },
  {
    id: "CLSP4",
    codigo: "CLSP-4",
    nombre: "Cinta Larga 30m/100\" (4)",
    categoria: "EQUIPOS DE MEDICIÓN DE CAMPO",
    frecuencia_mant: "cuatrimestral",
    frecuencia_verif: "cuatrimestral",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "CAMPO AYM",
    programacion: {
      2025: { 1: "M/V", 5: "M/V", 9: "M/V" },
      2026: { 1: "M/V", 5: "M/V", 9: "M/V" }
    }
  },
  {
    id: "CLSP5",
    codigo: "CLSP-5",
    nombre: "Cinta Larga 30m/100\" (5)",
    categoria: "EQUIPOS DE MEDICIÓN DE CAMPO",
    frecuencia_mant: "cuatrimestral",
    frecuencia_verif: "cuatrimestral",
    frecuencia_calib: "no aplica",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "CAMPO AYM",
    programacion: {
      2025: { 1: "M/V", 5: "M/V", 9: "M/V" },
      2026: { 1: "M/V", 5: "M/V", 9: "M/V" }
    }
  },
  // === PATRONES DE CAMPO ===
  {
    id: "MWPS11",
    codigo: "MWPS11",
    nombre: "Manómetro WIKA 100 psi",
    categoria: "EQUIPOS PATRÓN DE CAMPO",
    frecuencia_mant: "cuatrimestral",
    frecuencia_verif: "no aplica",
    frecuencia_calib: "cada 2 años",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "CAMPO AYM",
    programacion: {
      2025: { 4: "M", 8: "M" },
      2026: { 4: "M", 8: "M", 12: "C" }
    }
  },
  {
    id: "CLSP1",
    codigo: "CLSP-1",
    nombre: "Cinta Larga Stanley 50m/165\"",
    categoria: "EQUIPOS PATRÓN DE CAMPO",
    frecuencia_mant: "cuatrimestral",
    frecuencia_verif: "no aplica",
    frecuencia_calib: "cada 2 años",
    responsable: "Ing. Roberth Campaña",
    ubicacion: "CAMPO AYM",
    programacion: {
      2025: { 4: "M", 8: "M" },
      2026: { 4: "M", 8: "M", 12: "C" }
    }
  }
];

// Meses
const MESES = [
  { num: 1, nombre: "ENE", completo: "Enero" },
  { num: 2, nombre: "FEB", completo: "Febrero" },
  { num: 3, nombre: "MAR", completo: "Marzo" },
  { num: 4, nombre: "ABR", completo: "Abril" },
  { num: 5, nombre: "MAY", completo: "Mayo" },
  { num: 6, nombre: "JUN", completo: "Junio" },
  { num: 7, nombre: "JUL", completo: "Julio" },
  { num: 8, nombre: "AGO", completo: "Agosto" },
  { num: 9, nombre: "SEP", completo: "Septiembre" },
  { num: 10, nombre: "OCT", completo: "Octubre" },
  { num: 11, nombre: "NOV", completo: "Noviembre" },
  { num: 12, nombre: "DIC", completo: "Diciembre" }
];

// Inicializar estado de actividades (simulado: cumplido hasta noviembre 2025)
function inicializarEstado() {
  const estado = {};
  const hoy = new Date();
  const anioActual = 2025; // Según el programa
  const mesActual = 12;    // Diciembre es el pendiente

  EQUIPOS.forEach(eq => {
    estado[eq.id] = {};
    [2025, 2026].forEach(anio => {
      estado[eq.id][anio] = {};
      for (let mes = 1; mes <= 12; mes++) {
        const tipo = eq.programacion[anio]?.[mes];
        if (tipo) {
          // Hasta noviembre 2025 se considera cumplido
          const cumplido = (anio < 2025) || (anio === 2025 && mes < 12);
          estado[eq.id][anio][mes] = {
            tipo: tipo,
            estado: cumplido ? "completado" : "pendiente",
            registros: cumplido ? [{
              fecha: `${anio}-${String(mes).padStart(2,'0')}-15`,
              descripcion: "Registro histórico de cumplimiento",
              materiales: "-",
              observaciones: "Cumplido según programa anterior",
              responsable: "Ing. Roberth Campaña",
              fotos: [],
              certificado: null,
              verificacion: null
            }] : []
          };
        }
      }
    });
  });
  return estado;
}
