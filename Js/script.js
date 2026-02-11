//© Zero - Código libre no comercial


// Cargar la imagen de Snoopy (reemplazó el árbol animado)
// Mostrar contenido después de un pequeño delay
setTimeout(() => {
  showDedicationText();
  // Mostrar petalos flotando
  startFloatingObjects();
  // Mostrar cuenta regresiva
  showCountdown();
  // Iniciar música de fondo
  playBackgroundMusic();
}, 500);

// Efecto máquina de escribir para el texto de dedicatoria (seguidores)
function getURLParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

// Variable global para guardar el total de latidos actual
let totalLatidosActuales = 0;

function showDedicationText() { //seguidores
  let text = getURLParam('text');
  if (!text) {
    text = `Si alguna vez te has preguntado¿Cuántas veces ha latido mi corazón desde que estoy contigo? La respuesta sería <span id="latidos-dinamicos" style="font-weight: bold;">0</span> hasta el momento y eso equivale a qué  el amor que te tengo sería cada día más grande❤️`;  } else {
    text = decodeURIComponent(text).replace(/\\n/g, '\n');
  }
  const container = document.getElementById('dedication-text');
  container.classList.add('typing');
  let i = 0;
  function type() {
    if (i <= text.length) {
      container.innerHTML = text.slice(0, i);
      i++;
      setTimeout(type, text[i - 2] === '\n' ? 350 : 45);
    } else {
      // Al terminar el typing, mostrar la firma animada
      setTimeout(showSignature, 600);
    }
  }
  type();
}

// Firma manuscrita animada
function showSignature() {
  // Cambia para buscar la firma dentro del contenedor de dedicatoria
  const dedication = document.getElementById('dedication-text');
  let signature = dedication.querySelector('#signature');
  if (!signature) {
    signature = document.createElement('div');
    signature.id = 'signature';
    signature.className = 'signature';
    dedication.appendChild(signature);
  }
  let firma = getURLParam('firma');
  signature.textContent = firma ? decodeURIComponent(firma) : "Con amor, Mar";
  signature.classList.add('visible');
}



// Controlador de objetos flotantes
function startFloatingObjects() {
  const container = document.getElementById('floating-objects');
  let count = 0;
  function spawn() {
    let el = document.createElement('div');
    el.className = 'floating-petal';
    // Posición inicial
    el.style.left = `${Math.random() * 90 + 2}%`;
    el.style.top = `${100 + Math.random() * 10}%`;
    el.style.opacity = 0.7 + Math.random() * 0.3;
    container.appendChild(el);

    // Animación flotante
    const duration = 6000 + Math.random() * 4000;
    const drift = (Math.random() - 0.5) * 60;
    setTimeout(() => {
      el.style.transition = `transform ${duration}ms linear, opacity 1.2s`;
      el.style.transform = `translate(${drift}px, -110vh) scale(${0.8 + Math.random() * 0.6}) rotate(${Math.random() * 360}deg)`;
      el.style.opacity = 0.2;
    }, 30);

    // Eliminar después de animar
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, duration + 2000);

    // Generar más objetos
    if (count++ < 32) setTimeout(spawn, 350 + Math.random() * 500);
    else setTimeout(spawn, 1200 + Math.random() * 1200);
  }
  spawn();
}

// Cuenta regresiva o fecha especial
function showCountdown() {
  const container = document.getElementById('countdown');
  let startParam = getURLParam('start');
  let eventParam = getURLParam('event');
  let startDate = startParam ? new Date(startParam + 'T00:00:00') : new Date('2025-07-07T00:00:00'); 
  let eventDate = eventParam ? new Date(eventParam + 'T00:00:00') : new Date('2027-10-23T00:00:00');

  function update() {
    const now = new Date();
    // Si la fecha actual es después del evento, usar la fecha del evento como fecha final
    const fechaFinal = now > eventDate ? eventDate : now;
    let diff = fechaFinal - startDate;
    let days = Math.floor(diff / (1000 * 60 * 60 * 24));
    let seconds = Math.floor(diff / 1000);
    
    const latidosPorMinuto = 72;
    const latidosPorSegundo = (latidosPorMinuto / 60).toFixed(2);
    const totalLatidos = Math.floor((latidosPorMinuto / 60) * seconds);
    
    // Actualizar la variable global
    totalLatidosActuales = totalLatidos;
    
    // Actualizar el número dinámico en el texto de dedicación
    const latidosDinamicos = document.getElementById('latidos-dinamicos');
    if (latidosDinamicos) {
      latidosDinamicos.textContent = totalLatidos.toLocaleString('es-ES');
    }
    
    container.innerHTML =
      `Dias que han latido mi corazon por ti: <b>${days}</b><br>` +
      `Latidos por minuto: <b>${latidosPorMinuto}</b><br>` +
      `Latidos por segundo: <b>${latidosPorSegundo}</b><br>` +
      `Total de latidos: <b>${totalLatidos.toLocaleString('es-ES')}</b>`;
    container.classList.add('visible');
  }
  update();
  setInterval(update, 1000);
}

// --- Música de fondo ---
function playBackgroundMusic() {
  const audio = document.getElementById('bg-music');
  if (!audio) return;

  // --- Opción archivo local por parámetro 'musica' ---
  let musicaParam = getURLParam('musica');
  if (musicaParam) {
    // Decodifica y previene rutas maliciosas
    musicaParam = decodeURIComponent(musicaParam).replace(/[^\w\d .\-]/g, '');
    audio.src = 'Music/' + musicaParam;
  }

  // --- Opción YouTube (solo mensaje de ayuda) ---
  let youtubeParam = getURLParam('youtube');
  if (youtubeParam) {
    // Muestra mensaje de ayuda para descargar el audio
    let helpMsg = document.getElementById('yt-help-msg');
    if (!helpMsg) {
      helpMsg = document.createElement('div');
      helpMsg.id = 'yt-help-msg';
      helpMsg.style.position = 'fixed';
      helpMsg.style.right = '18px';
      helpMsg.style.bottom = '180px';
      helpMsg.style.background = 'rgba(255,255,255,0.95)';
      helpMsg.style.color = '#e60026';
      helpMsg.style.padding = '10px 16px';
      helpMsg.style.borderRadius = '12px';
      helpMsg.style.boxShadow = '0 2px 8px #e6002633';
      helpMsg.style.fontSize = '1.05em';
      helpMsg.style.zIndex = 100;
      helpMsg.innerHTML = 'Para usar música de YouTube, descarga el audio (por ejemplo, usando y2mate, 4K Video Downloader, etc.), colócalo en la carpeta <b>Music</b> y usa la URL así:<br><br><code>?musica=nombre.mp3</code>';
      document.body.appendChild(helpMsg);
      setTimeout(() => { if(helpMsg) helpMsg.remove(); }, 15000);
    }
  }

  let btn = document.getElementById('music-btn');
  if (!btn) {
    btn = document.createElement('button');
    btn.id = 'music-btn';
    btn.textContent = '🔊 Música';
    btn.style.position = 'fixed';
    btn.style.bottom = '18px';
    btn.style.right = '18px';
    btn.style.zIndex = 99;
    btn.style.background = 'rgba(255,255,255,0.85)';
    btn.style.border = 'none';
    btn.style.borderRadius = '24px';
    btn.style.padding = '10px 18px';
    btn.style.fontSize = '1.1em';
    btn.style.cursor = 'pointer';
    document.body.appendChild(btn);
  }
  audio.volume = 0.7;
  audio.loop = true;
  // Intentar reproducir inmediatamente
  audio.play().then(() => {
    btn.textContent = '🔊 Música';
  }).catch(() => {
    // Si falla el autoplay, esperar click en el botón
    btn.textContent = '▶️ Música';
  });
  btn.onclick = () => {
    if (audio.paused) {
      audio.play();
      btn.textContent = '🔊 Música';
    } else {
      audio.pause();
      btn.textContent = '🔈 Música';
    }
  };
}

// Intentar reproducir la música lo antes posible (al cargar la página)
window.addEventListener('DOMContentLoaded', () => {
  playBackgroundMusic();
});

/**
 * Calcula los latidos del corazón desde una fecha específica
 * @param {string|Date} fechaInicio - Fecha de inicio (ej: "2023-01-15" o new Date())
 * @param {number} frecuenciaCardiaca - Latidos por minuto (por defecto 72)
 * @returns {Object} Objeto con latidosPorSegundo, latidosPorMinuto, latidosPorHora, latidosPorDia y totalLatidos
 */
function calcularLatidos(fechaInicio, frecuenciaCardiaca = 72) {
  // Convertir la fecha de inicio si es string
  if (typeof fechaInicio === 'string') {
    fechaInicio = new Date(fechaInicio);
  }
  
  // Validar que sea una fecha válida
  if (!(fechaInicio instanceof Date) || isNaN(fechaInicio)) {
    return { error: 'Fecha inválida' };
  }
  
  // Calcular diferencia en milisegundos
  const ahora = new Date();
  const diferenciaMilisegundos = ahora - fechaInicio;
  
  // Validar que la fecha no sea en el futuro
  if (diferenciaMilisegundos < 0) {
    return { error: 'La fecha no puede ser en el futuro' };
  }
  
  // Convertir a diferentes unidades
  const segundos = diferenciaMilisegundos / 1000;
  const minutos = segundos / 60;
  const horas = minutos / 60;
  const dias = horas / 24;
  
  // Calcular latidos en diferentes intervalos
  const latidosPorSegundo = frecuenciaCardiaca / 60;
  const latidosPorMinuto = frecuenciaCardiaca;
  const latidosPorHora = frecuenciaCardiaca * 60;
  const latidosPorDia = frecuenciaCardiaca * 60 * 24;
  const totalLatidos = Math.floor(latidosPorSegundo * segundos);
  
  return {
    fecha_inicio: fechaInicio.toLocaleString('es-ES'),
    fecha_actual: ahora.toLocaleString('es-ES'),
    tiempo_transcurrido: {
      segundos: Math.floor(segundos),
      minutos: Math.floor(minutos),
      horas: Math.floor(horas),
      dias: Math.floor(dias)
    },
    latidos_por_segundo: latidosPorSegundo.toFixed(2),
    latidos_por_minuto: latidosPorMinuto,
    latidos_por_hora: latidosPorHora,
    latidos_por_dia: latidosPorDia,
    total_latidos: totalLatidos,
    total_latidos_formateado: totalLatidos.toLocaleString('es-ES')
  };
}

/**
 * Función corta para obtener solo latidos por minuto
 * @param {string|Date} fechaInicio - Fecha de inicio
 * @param {number} frecuenciaCardiaca - Latidos por minuto (por defecto 72)
 * @returns {number} Latidos por minuto
 */
function getLatidosPorMinuto(fechaInicio, frecuenciaCardiaca = 72) {
  return frecuenciaCardiaca;
}

/**
 * Función corta para obtener solo latidos por segundo
 * @param {string|Date} fechaInicio - Fecha de inicio
 * @param {number} frecuenciaCardiaca - Latidos por minuto (por defecto 72)
 * @returns {string} Latidos por segundo
 */
function getLatidosPorSegundo(fechaInicio, frecuenciaCardiaca = 72) {
  return (frecuenciaCardiaca / 60).toFixed(2);
}

/**
 * Función para mostrar los latidos de forma continua en tiempo real
 * @param {string|Date} fechaInicio - Fecha de inicio
 * @param {string} elementoId - ID del elemento HTML donde mostrar
 * @param {number} frecuenciaCardiaca - Latidos por minuto (por defecto 72)
 */
function mostrarLatidosEnTiempoReal(fechaInicio, elementoId, frecuenciaCardiaca = 72) {
  const elemento = document.getElementById(elementoId);
  if (!elemento) {
    console.error(`Elemento con ID "${elementoId}" no encontrado`);
    return;
  }
  
  function actualizar() {
    const datos = calcularLatidos(fechaInicio, frecuenciaCardiaca);
    if (datos.error) {
      elemento.innerHTML = `<span style="color: red;">${datos.error}</span>`;
      return;
    }
    
    elemento.innerHTML = `
      <div style="font-family: Arial, sans-serif; text-align: center;">
        <h3>❤️ Latidos del Corazón ❤️</h3>
        <p><strong>Desde:</strong> ${datos.fecha_inicio}</p>
        <p><strong>Tiempo transcurrido:</strong> ${datos.tiempo_transcurrido.dias} días, ${datos.tiempo_transcurrido.horas % 24} horas, ${datos.tiempo_transcurrido.minutos % 60} minutos</p>
        <p style="font-size: 18px; color: #C1321F;"><strong>Total de latidos:</strong> ${datos.total_latidos_formateado}</p>
        <p><strong>Latidos por minuto:</strong> ${datos.latidos_por_minuto}</p>
        <p><strong>Latidos por segundo:</strong> ${datos.latidos_por_segundo}</p>
      </div>
    `;
  }
  
  // Actualizar inmediatamente
  actualizar();
  
  // Actualizar cada segundo
  setInterval(actualizar, 1000);
}

// Ejemplo de uso:
// calcularLatidos("2023-01-15", 72)
// mostrarLatidosEnTiempoReal("2023-01-15", "id-del-elemento", 72)
