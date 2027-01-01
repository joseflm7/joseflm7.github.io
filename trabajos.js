const TRABAJOS = [
  {
    titulo: "Racha · sistema para gimnasios",
    fecha: "2027-01",
    descripcion:
      "Control de entrada con el código QR del celular o de la credencial, leído con la cámara de cualquier tablet, teléfono o computadora, y que sigue funcionando sin internet. Cobros, corte de caja, avisos de pago por WhatsApp, un contador del dinero que esos avisos recuperan y un modo sencillo con botones grandes. Lo vendo en línea con New Era Solutions.",
    etiquetas: ["Python", "FastAPI", "React", "SQLite", "PWA", "Docker"],
    archivo: "https://joseflm7.github.io/racha/demo/"
  },
  {
    titulo: "Libreta · administración para pymes",
    fecha: "2026-12",
    descripcion:
      "Punto de venta e inventario para negocios de mostrador: arma el pedido de cada proveedor según lo que se vende, lleva el fiado con límite y estado de cuenta para el cliente, corte de caja a ciegas, ventas que no se pueden borrar y una pantalla de \"qué hacer hoy\". Excel mensual para el contador.",
    etiquetas: ["React", "FastAPI", "SQLite", "PyInstaller", "GitHub Actions"],
    descarga: "https://github.com/joseflm7/libreta/releases/latest",
    repo: "https://github.com/joseflm7/libreta"
  },
  {
    titulo: "Día 17 · sistema para despachos contables",
    fecha: "2026-12",
    descripcion:
      "Descarga masiva de facturas del SAT (servicio web v1.5 con e.firma cifrada), papeles de trabajo de IVA e ISR, calendario de obligaciones de toda la cartera, alertas de proveedores EFOS (69-B), conciliación bancaria y portal para cada cliente.",
    etiquetas: ["Python", "FastAPI", "React", "XML firmado", "SQLite", "PyInstaller"],
    descarga: "https://github.com/joseflm7/dia17/releases/latest",
    repo: "https://github.com/joseflm7/dia17"
  },
  {
    titulo: "Jornada 40 · registro de la jornada laboral",
    fecha: "2026-12",
    descripcion:
      "Checador hecho para la reforma de las 40 horas y las disposiciones de la STPS: registro con el celular (QR que cambia cada 30 s) o en una pantalla con PIN, horas extra con los límites de cada año, libro inalterable con huellas SHA-256 y exportación en JSON, CSV y PDF.",
    etiquetas: ["Python", "FastAPI", "React", "SQLite", "PyInstaller", "GitHub Actions"],
    descarga: "https://github.com/joseflm7/jornada40/releases/latest",
    repo: "https://github.com/joseflm7/jornada40"
  },
  {
    titulo: "Prospecta · buscador de clientes",
    fecha: "2026-12",
    descripcion:
      "Herramienta de escritorio que busca negocios locales en Google Places y OpenStreetMap, detecta qué les falta (página web, fotos, reseñas, horario), busca en varias ciudades de una tanda, aprende de tus respuestas qué negocios contestan más para escribirles primero, arma mensajes personalizados con hasta tres seguimientos y lleva los proyectos vendidos y las visitas de cada página. Se actualiza sola.",
    etiquetas: ["Python", "FastAPI", "React", "Google Places API", "Cloudflare Analytics"],
    descarga: "https://github.com/joseflm7/prospecta/releases/latest",
    repo: "https://github.com/joseflm7/prospecta"
  },
  {
    titulo: "Agenda de barbería",
    fecha: "2026-12",
    descripcion:
      "Sistema de citas: reserva en línea desde el celular, agenda por barbero con usuarios y roles, recordatorios por correo y reportes de ingresos, ocupación y horas pico. Sin citas empalmadas, ni con reservas simultáneas.",
    etiquetas: ["React", "FastAPI", "PostgreSQL", "Docker", "GitHub Actions"],
    archivo: "https://agenda-barberia-t937.onrender.com/",
    repo: "https://github.com/joseflm7/agenda-barberia"
  },
  {
    titulo: "Expediente Aduanal",
    fecha: "2026-12",
    descripcion:
      "Lee pedimentos y facturas, incluso escaneados (OCR), encuentra cada herramienta por número de serie, revisa que el pedimento esté pagado, explica cada clave del pedimento y arma el expediente de exportación con Excel para revisión.",
    etiquetas: ["Python", "FastAPI", "Tesseract OCR", "OpenCV", "SQLite", "Docker"],
    archivo: "https://expediente-aduanal.onrender.com/",
    descarga: "https://github.com/joseflm7/expediente-aduanal/releases/latest",
    repo: "https://github.com/joseflm7/expediente-aduanal"
  },
  {
    titulo: "Conciliador CFDI",
    fecha: "2026-12",
    descripcion:
      "Herramienta web y de escritorio que valida facturas XML del SAT (CFDI 3.3 y 4.0), las concilia con el banco, clasifica en qué se gasta, ordena facturas y PDF en carpetas y genera reportes en Excel.",
    etiquetas: ["Python", "FastAPI", "pandas", "SQLite", "Chart.js", "PyInstaller"],
    archivo: "https://conciliador-cfdi.onrender.com/",
    descarga: "https://github.com/joseflm7/conciliador-cfdi/releases/latest",
    repo: "https://github.com/joseflm7/conciliador-cfdi"
  },
  {
    titulo: "México en datos",
    fecha: "2026-12",
    descripcion:
      "Dashboard interactivo con estadísticas oficiales del INEGI: población y escolaridad de los 32 estados, PIB, inflación, desempleo y salud.",
    etiquetas: ["React", "Chart.js", "Vite", "GitHub Actions"],
    archivo: "https://joseflm7.github.io/mexico-en-datos/",
    repo: "https://github.com/joseflm7/mexico-en-datos"
  }
];
