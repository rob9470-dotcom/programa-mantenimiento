# Programa de Mantenimiento, Calibración y Verificación de Equipos
**EMAPA – Unidad de Acometidas y Medidores**

## Cómo usar

1. Abre el archivo `index.html` en cualquier navegador moderno (Chrome, Edge, Firefox).
2. Ingresa con:
   - **Administrador:** Usuario `RCAMPANA` / Clave `BATTOUCH`
   - **Invitado (solo lectura):** Usuario `INVITADO` / Clave `INVITADO`

## Funcionalidades incluidas en este prototipo

- Vista principal tipo matriz idéntica al programa original (2025-2026)
- Filtros por año, mes y categoría
- Dashboard de porcentaje de cumplimiento
- Colores: **Rojo** = Pendiente · **Verde** = Ejecutado
- Clic en equipo → abre Hoja de Vida (RG-GC-AYM-12)
- Clic en actividad (M / V / C / M/V):
  - Registro de mantenimiento con fotos
  - Registro de verificación
  - Carga de certificado de calibración
  - Historial del equipo
- Al guardar → la actividad pasa a verde y se simula envío de correo a rcampana@emapa.gob.ec
- Módulo “Planificar siguiente bienio” → genera PDF imprimible 2027-2028 con firmas
- Estado inicial: cumplido hasta noviembre 2025 · pendientes en diciembre
- Datos se guardan en el navegador (localStorage)

## Notas importantes

- Este es un **prototipo funcional** que corre 100% en el navegador.
- Los correos se simulan en la consola del navegador (F12 → Console).
- Para producción real se necesitará:
  - Backend (base de datos)
  - Servicio real de envío de correos
  - Almacenamiento de archivos en servidor
  - Hosting web

## Próximos pasos posibles

1. Conectar a base de datos real
2. Envío real de correos (SMTP / API)
3. Alertas automáticas diarias 10 días antes
4. Formularios de verificación con todas las fórmulas exactas de cada equipo
5. Firmas digitales o carga de firmas escaneadas
