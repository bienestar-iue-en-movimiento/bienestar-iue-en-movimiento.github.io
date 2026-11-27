
// Información de los servicios

const servicios = {
    Deportes: "Consulta las actividades deportivas, recreativas y los torneos universitarios con Bienestar Institucional.",

    Cultura: "Consulta los espacios de música, danza, teatro y otras actividades artísticas.",

    Salud: "Conoce las opciones de promoción de la salud y prevención de enfermedades.",

    Psicología: "Consulta con Bienestar Institucional las opciones de orientación psicológica y acompañamiento emocional.",

    Beneficios: "Consulta los apoyos, beneficios y oportunidades disponibles para los estudiantes.",

    Eventos: "Consulta las próximas actividades y eventos de la comunidad universitaria."
};

// Funcionamiento de los botones Ver más

const datosBienestar = {

    "Deportes": {
        titulo: "⚽ Deportes y recreación",
        descripcion: "La IUE promueve la actividad física y la integración universitaria.",
        actividades: [
            "Fútbol masculino y femenino",
            "Baloncesto",
            "Voleibol",
            "Ajedrez",
            "Taekwondo",
            "Tenis de mesa",
            "Rugby",
            "Gimnasio institucional",
            "Spinning, rumba y entrenamiento funcional"
 
],
horario: "Gimnasio: lunes a jueves de 5:00 a.m. a 9:00 p.m. Viernes de 5:00 a.m. a 8:00 p.m. Sábados de 8:00 a.m. a 1:00 p.m.",

requisitos: [
    "El gimnasio atiende a estudiantes, egresados, docentes y administrativos.",
    "Requisitos específicos de inscripción pendientes de confirmar."
],

inscripcion: "Comunícate con Bienestar Institucional para conocer el proceso de inscripción y la disponibilidad de las actividades deportivas.",

contacto: "Bienestar Institucional: (604) 339 1010, extensión 5602. Correo: luisa.buritica@iue.edu.co",

fuente: "www.iue.edu.co/bienestar-institucional/ y Directorio Institucional IUE. Consulta: 27 de noviembre de 2026."

    },

    "Cultura": {
        titulo: "🎭 Arte y cultura",
        descripcion: "Espacios para desarrollar la creatividad y el talento artístico.",
        actividades: [
            "Bajo Clave",
            "Chokolistoz Banda Rock",
            "IUEscénico - Teatro",
            "Banda La 39 Sur",
            "Talleres de baile",
            "Fotografía digital",
            "Guitarra"
        ],
        horario: "Bienestar Institucional: lunes a viernes de 7:00 a.m. a 7:00 p.m. Sábados de 7:00 a.m. a 2:00 p.m. Los horarios de los talleres deben confirmarse.",

requisitos: [
    "Dirigido a estudiantes, egresados, docentes y administrativos.",
    "Consultar la disponibilidad y los requisitos de cada grupo artístico."
],

inscripcion: "Comunícate con el área de Deporte y Cultura para consultar los cupos, horarios y procesos de inscripción.",

contacto: "Deporte y Cultura: (604) 339 1010, extensión 5701. Correo: sebastian.santa@iue.edu.co",

fuente: "Bienestar Institucional, Directorio Institucional y Canales de Atención IUE. Consulta: 27 de noviembre de 2026."
    },

    "Salud": {
        titulo: "❤️ Salud",
        descripcion: "Servicios orientados al autocuidado y la prevención de enfermedades.",
        actividades: [
            "Medicina general",
            "Nutrición y dietética",
            "Fisioterapia",
            "Planificación familiar",
            "Jornadas de salud",
            "Transcripción de incapacidades"
        ],
        horario: "Bienestar Institucional: lunes a viernes de 7:00 a.m. a 7:00 p.m. Sábados de 7:00 a.m. a 2:00 p.m. Los horarios de las consultas médicas deben confirmarse.",

requisitos: [
    "Pertenecer a la comunidad universitaria.",
    "Confirmar los requisitos de cada consulta.",
    "Para transcribir incapacidades médicas, realizar la solicitud dentro de las dos semanas posteriores a su expedición por la EPS.",
    "No se aceptan incapacidades con enmendaduras."
],

inscripcion: "Comunícate con el área de Bienestar Institucional para solicitar orientación, citas médicas, nutrición, fisioterapia y demás servicios de promoción y prevención.",

contacto: "Bienestar Institucional: (604) 339 1010, extensión 5602. Correo: luisa.buritica@iue.edu.co.",

fuente: "Bienestar Institucional, Directorio Institucional y Canales de Atención IUE. Consulta: 27 de noviembre de 2026."
    },

    "Psicología": {
        titulo: "🧠 Apoyo psicológico",
        descripcion: "Acompañamiento para el bienestar emocional de los estudiantes.",
        actividades: [
            "Asesoría psicológica",
            "Orientación personal",
            "Acompañamiento emocional",
            "Ruta de atención de emergencias psicológicas"
        ],
        horario: "Bienestar Institucional: lunes a viernes de 7:00 a.m. a 7:00 p.m. Sábados de 7:00 a.m. a 2:00 p.m. El horario de las citas psicológicas debe confirmarse.",

requisitos: [
    "Ser estudiante de la IUE.",
    "Solicitar orientación para acceder al servicio.",
    "Confirmar la disponibilidad de citas."
],

inscripcion: "Comunícate con Bienestar Institucional para solicitar una cita de asesoría psicológica y recibir acompañamiento personal y emocional.",

contacto: "Bienestar Institucional: (604) 339 1010, extensión 5602. Correo: luisa.buritica@iue.edu.co.",

fuente: "Bienestar Institucional, Directorio Institucional y Canales de Atención IUE. Consulta: 27 de noviembre de 2026."
    },

    "Beneficios": {
        titulo: "🎁 Beneficios estudiantiles",
        descripcion: "Programas de apoyo sujetos a requisitos y convocatorias.",
        actividades: [
            "Programa alimentario",
            "Monitorías",
            "Beneficios de cooperativas",
            "Renta Joven",
            "Política de gratuidad",
            "Descuento del Metro",
            "Descuento por parentesco"
        ],
        horario: "Monitorías y programa alimentario: del 14 al 23 de diciembre de 2026. Descuento por parentesco: del 14 de diciembre de 2026 al 5 de marzo de 2027, según el cronograma de Bienestar.",

requisitos: [
    "Programa alimentario: cursar mínimo el 80% de los créditos y pertenecer a las categorías A, B, C o D1 del Sisbén IV.",
    "Monitorías: haber cursado el primer semestre, tener promedio semestral mínimo de 3.5 y matricular el 80% de la carga académica.",
    "Cooperativas: presentar dificultades económicas para pagar la matrícula.",
    "Descuento por parentesco: acreditar el vínculo familiar con otro estudiante activo de pregrado. Beneficio del 10%.",
    "Descuento del Metro: residir en Medellín, estrato 1, 2 o 3, tener entre 10 y 28 años y tarjeta Cívica personalizada. Aplican condiciones adicionales.",
    "Renta Joven y gratuidad: cumplir las condiciones de cada programa."
],

inscripcion: "Completar el formulario del beneficio correspondiente, presentar los documentos solicitados y esperar los resultados de la convocatoria.",

contacto: "Bienestar Institucional: (604) 339 1010. Solicitar orientación sobre apoyos socioeconómicos.",

fuente: "www.iue.edu.co/bienestar-institucional/ y Resolución 287 del 5 de febrero de 2025. Consulta: 27 de noviembre de 2026."
    },

    "Eventos": {
        titulo: "📅 Eventos y actividades",
        descripcion: "Actividades que fortalecen la participación universitaria.",
        actividades: [
            "Festival de las Artes",
            "Festival de la Canción",
            "Desafío IUE",
            "Torneos interfacultades",
            "Jornadas de salud"
        ],
        horario: "Eventos realizados en 2026: Jornadas Universitarias, Festival de las Artes y Semana de la Salud, del 5 al 10 de octubre. Festival de la Canción: 9 de octubre a las 3:00 p.m. Próximas fechas pendientes de publicación.",

requisitos: [
    "Cumplir las condiciones de participación de cada evento.",
    "Realizar la inscripción previa cuando sea requerida.",
    "Respetar los horarios y las normas de cada actividad.",
    "Consultar los cupos disponibles."
],

inscripcion: "Solicita información en Bienestar Institucional sobre las próximas actividades. Cuando el evento requiera inscripción, diligencia el formulario correspondiente dentro de las fechas establecidas.",

contacto: "Bienestar Institucional: (604) 339 1010, extensión 5602. Correo: luisa.buritica@iue.edu.co.",

fuente: "Bienestar Institucional, Calendario Académico 2026 y Directorio Institucional IUE. Consulta: 27 de noviembre de 2026."
    },

    "Permanencia": {
        titulo: "📚 Permanencia estudiantil",
        descripcion: "Acompañamiento para fortalecer el aprendizaje y prevenir la deserción académica.",
        actividades: [
            "Asesorías académicas",
            "Asesorías psicopedagógicas",
            "Consultorio matemático",
            "Métodos de estudio",
            "Orientación vocacional",
            "Semestre de afianzamiento"
        ],
        horario: "Los horarios de las asesorías, el consultorio matemático y los talleres se establecen según la programación académica de cada semestre.",

requisitos: [
    "Ser estudiante de la IUE para acceder al acompañamiento académico institucional.",
    "Presentar el carné estudiantil para acceder al consultorio matemático.",
    "Para el semestre de afianzamiento, cumplir las condiciones establecidas en la Política de Permanencia, relacionadas con la pérdida reiterada de asignaturas o el bajo promedio académico."
],

inscripcion: "Comunícate con la oficina de Permanencia para solicitar asesorías, acompañamiento académico, orientación vocacional o información sobre el semestre de afianzamiento. Para el consultorio matemático, consulta la programación disponible.",

contacto: "Programa de Permanencia: (604) 339 1010, extensión 1163. Correo: permanencia@iue.edu.co. Laboratorio LEO: laboratorioleo@iue.edu.co.",

fuente: "Programa de Permanencia IUE, Política de Permanencia y Consultorio Matemático. Consulta: 27 de noviembre de 2026."
    },

    "Inclusión": {
        titulo: "🤝 Equidad e inclusión",
        descripcion: "Área institucional dedicada al bienestar, la equidad y la inclusión.",
        actividades: [
            "Información sobre equidad",
            "Orientación sobre inclusión",
            "Consulta de los servicios del área"
        ],
        horario: "Bienestar Institucional: lunes a viernes de 7:00 a.m. a 7:00 p.m. Sábados de 7:00 a.m. a 2:00 p.m. Confirmar el horario específico de Equidad e Inclusión.",

requisitos: [
    "Pertenecer a la comunidad universitaria.",
    "Solicitar orientación según la necesidad de acompañamiento.",
    "Consultar las condiciones específicas de cada ruta de atención."
],

inscripcion: "Acude a la oficina de Equidad e Inclusión, ubicada en el bloque 9, o comunícate por correo electrónico. Puedes solicitar acompañamiento por discriminación, violencias de género, discapacidad, neurodivergencia o situaciones relacionadas con el conflicto armado. La orientación es confidencial.",

contacto: "Oficina de Bienestar, Equidad e Inclusión: (604) 339 1010, extensiones 5651 y 5655. Correo: equidadeinclusion@iue.edu.co.",

fuente: "www.iue.edu.co/equidad-e-inclusion/, Directorio Institucional y Canales de Atención IUE. Consulta: 27 de noviembre de 2026."
    }
};

function informacion(servicio) {

    const nombre = servicio.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    let datos = datosBienestar[servicio];

    if (nombre.includes("psico")) {
        datos = datosBienestar["Psicología"];
    }

    if (!datos) {
        return;
    }

    document.getElementById("tituloServicio")
        .textContent = datos.titulo;

    document.getElementById("descripcionServicio")
        .textContent = datos.descripcion;

    const lista = document.getElementById("listaActividades");

    lista.innerHTML = "";

    datos.actividades.forEach(function(actividad) {
        const elemento = document.createElement("li");
        elemento.textContent = actividad;
        lista.appendChild(elemento);
    });


document.getElementById("horarioServicio").textContent =
    datos.horario || "Horario pendiente de confirmar.";

const requisitos = document.getElementById("requisitosServicio");

requisitos.innerHTML = "";

(datos.requisitos || ["Pendientes de confirmar."]).forEach(function(requisito) {
    const elemento = document.createElement("li");
    elemento.textContent = requisito;
    requisitos.appendChild(elemento);
});

document.getElementById("inscripcionServicio").textContent =
    datos.inscripcion || "Información pendiente de confirmar.";

document.getElementById("contactoServicio").textContent =
    datos.contacto || "Contacto pendiente de confirmar.";

document.getElementById("fuenteServicio").textContent =
    datos.fuente || "Información pendiente de verificación con Bienestar Institucional IUE.";

    document.getElementById("ventanaServicio").showModal();
}

function cerrarVentana() {
    document.getElementById("ventanaServicio").close();
}






// Funcionamiento del asistente virtual

function responder() {
    const entrada = document.getElementById("pregunta");
    const chat = document.getElementById("chat");
    const mensaje = entrada.value.trim();

    if (mensaje === "") return;

    const texto = mensaje.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    let servicio;
    let respuesta;

    if (/deporte|futbol|gimnasio|baloncesto|voleibol/.test(texto)) {
        servicio = "Deportes";
    }
    else if (/cultura|danza|musica|teatro|guitarra/.test(texto)) {
        servicio = "Cultura";
    }
    else if (/psicolog|ansiedad|estres|emocional/.test(texto)) {
        servicio = "Psicología";
    }
    else if (/salud|medic|nutricion|fisioterapia|incapacidad/.test(texto)) {
        servicio = "Salud";
    }
    else if (/beneficio|beca|subsidio|metro|alimentario|monitoria|gratuidad/.test(texto)) {
        servicio = "Beneficios";
    }
    else if (/evento|festival|torneo|jornada/.test(texto)) {
        servicio = "Eventos";
    }
    else if (/permanencia|matematica|asesoria|afianzamiento/.test(texto)) {
        servicio = "Permanencia";
    }
    else if (/inclusion|equidad|discriminacion/.test(texto)) {
        servicio = "Inclusión";
    }

    if (servicio && datosBienestar[servicio]) {
        const datos = datosBienestar[servicio];

       if (/donde|ubicacion|bloque|lugar|queda/.test(texto)) {
    respuesta = datos.ubicacion || datos.inscripcion ||
        "Ubicación pendiente de confirmar.";
}
else if (/horario|hora|cuando|fecha/.test(texto)) {
    respuesta = datos.horario;
}
        else if (/requisito|documento/.test(texto)) {
            respuesta = (datos.requisitos || []).join(" • ");
        }
        else if (/inscri|acceder|solicitar|cita/.test(texto)) {
            respuesta = datos.inscripcion;
        }
        else if (/contacto|correo|telefono/.test(texto)) {
            respuesta = datos.contacto;
        }
        else {
            respuesta = datos.descripcion +
                " Actividades: " +
                datos.actividades.join(", ") +
                ". Horarios: " + datos.horario +
                " Contacto: " + datos.contacto;
        }
    }
    else if (/hola|buenos dias|buenas/.test(texto)) {
        respuesta = "¡Hola! Soy el asistente virtual de Bienestar IUE en Movimiento. ¿En qué puedo ayudarte?";
    }
    else if (/gracias/.test(texto)) {
        respuesta = "¡Con mucho gusto! Estoy aquí para ayudarte.";
    }
    else {
        respuesta = "Puedo orientarte sobre deportes, cultura, salud, psicología, beneficios, eventos, permanencia e inclusión. ¿Qué deseas consultar?";
    }

    agregarMensaje("Tú: " + mensaje, "#fff0dc");

    agregarMensaje(
        "Asistente: " + (respuesta || "Información pendiente de confirmar."),
        "#e8f1fa"
    );

    entrada.value = "";
    entrada.focus();
    chat.scrollTop = chat.scrollHeight;
}

// Mostrar mensajes en el chat

function agregarMensaje(texto, color) {
    const chat = document.getElementById("chat");
    const parrafo = document.createElement("p");

    parrafo.textContent = texto;
    parrafo.style.backgroundColor = color;

    chat.appendChild(parrafo);
}

// Enviar mensajes presionando Enter

document.getElementById("pregunta")
    .addEventListener("keydown", function(evento) {
        if (evento.key === "Enter") {
            responder();
        }
    });
