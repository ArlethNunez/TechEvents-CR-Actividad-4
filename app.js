//eventos principales
console.log("Bienvenidos a TechEvents CR")
/*
CONST->X DEFECTO
LET-<CUADO UN VALOR CAMBIA
VAR->UNICAMENTE PA APLICAR CODIGO ANTIGUO
*/

const nombreEvento = "React Summit Alajuela" //string
const cuposTotales = 50 //number
const activo = true //boolean
let organizacion = null// nulo
let observacion //undefined

let cuposDisponibles = 35
cuposDisponibles--
console.log(cuposDisponibles)

console.log(typeof nombreEvento) //imprime de que tipo es la variable que stoy poniendo
console.log(typeof cuposTotales)
console.log(typeof activo)
console.log(typeof observacion)

console.log(
    `El evento ${nombreEvento} tiene ${cuposDisponibles}
    cupos disponibles.` 
)

console.log("Operadores matemáticos")
let inscritos = 15
cuposDisponibles = cuposTotales - inscritos
console.log(cuposDisponibles)

console.log("Operadores de comparación")
console.log(cuposDisponibles > 0)
console.log(cuposDisponibles === 35)
console.log(cuposDisponibles <= 10)

console.log("Operadores lógicos:")
const modalidad = "Presencial"
if(cuposDisponibles > 0 && activo){
    console.log("El evento permite inscripción")
}
if(modalidad === "Virtual" || modalidad === "Hibrida" ){
    console.log("El evento permite participacion en linea")
}
console.log("Condición simple")
if(cuposDisponibles > 0) {
    console.log("Inscripción disponible")
}

console.log("Condición doble")
if(cuposDisponibles > 0){
    console.log("Inscripción disponible")
}else{
    console.log("Evento lleno")
}

console.log("Condiciones múltiples")
if(cuposDisponibles > 10){
    console.log("Disponible")
}else if (cuposDisponibles > 0){
    console.log("Pocos cupos")
} else {
    console.log("Evento lleno")
}

console.log("Objetos")
const evento = {
    id:1,
    nombre: "React Simmit Alajuela",
    categoria: "Desarrollo web",
    modalidad: "Presencial",
    cuposTotales:50,
    inscritos: 15,
    activo: true
};

console.log(evento.nombre)
console.log(evento.categoria)


console.log("Arreglos")
const eventos = [
{
    id:1,
    nombre: "React Simmit Alajuela",
    categoria: "Desarrollo web",
    modalidad: "Presencial",
    cuposTotales:50,
    inscritos: 15,
    activo: true,
},
{
    id:2,
    nombre: "Foro de inteligencia artificial aplicada",
    categoria: "Inteligencia artificial",
    modalidad: "Presencial",
    cuposTotales:50,
    inscritos: 42,
    activo: true,
},
{
    id:3,
    nombre: "Introducción a la ciberseguridad",
    categoria: "Ciberseguridad",
    modalidad: "Presencial",
    cuposTotales:25,
    inscritos: 25,
    activo: true,
}
];

for(let i = 0; i < eventos.length; i++){
   console.log(eventos[i].nombre)
}

//for de arriba normal, el de abajo for each

for(const evento of eventos){
   console.log(evento.nombre)
}

//--------------------------------------------------------------------------

// Arreglo de eventos
const eventosActividad = [
    {
        id: 1,
        nombre: "React Summit Alajuela",
        categoria: "Desarrollo Web",
        modalidad: "Presencial",
        cuposTotales: 50,
        inscritos: 15,
        activo: true
    },
    {
        id: 2,
        nombre: "Foro de Inteligencia Artificial Aplicada",
        categoria: "Inteligencia Artificial",
        modalidad: "Híbrida",
        cuposTotales: 50,
        inscritos: 42,
        activo: true
    },
    {
        id: 3,
        nombre: "Introducción a la Ciberseguridad",
        categoria: "Ciberseguridad",
        modalidad: "Presencial",
        cuposTotales: 25,
        inscritos: 25,
        activo: true
    },
    {
        id: 4,
        nombre: "Bootcamp de Desarrollo Móvil con Flutter",
        categoria: "Desarrollo Móvil",
        modalidad: "Virtual",
        cuposTotales: 80,
        inscritos: 35,
        activo: true
    },
    {
        id: 5,
        nombre: "Cloud Computing Essentials",
        categoria: "Computación en la Nube",
        modalidad: "Híbrida",
        cuposTotales: 40,
        inscritos: 38,
        activo: false
    }
];


// Estado y contadores
// Se hace todo en un solo bucle para no recorrer el arreglo varias veces

let totalEventosActividad = eventosActividad.length;
let eventosConCupos = 0;
let eventosLlenos = 0;
let eventosActivos = 0;
let eventosInactivos = 0;

//  empezamos sin ganador y con -1 para que cualquier número real lo supere en la primera comparación
let eventoConMasCupos = null;
let maxCuposDisponibles = -1;

console.log("==================================================");
console.log("       REPORTE DE EVENTOS - TECHEVENTS CR");
console.log("==================================================");
console.log(`Total de eventos registrados: ${totalEventosActividad}`);
console.log("==================================================");
console.log("DETALLE DE EVENTOS");
console.log("==================================================");

for (const ev of eventosActividad) {

    // Calculo cupos
    let cuposDisponibles = ev.cuposTotales - ev.inscritos;

    // Estado según cantidad de cupos
    let estado;
    if (cuposDisponibles > 10) {
        estado = "Disponible";
    } else if (cuposDisponibles >= 1) {
        estado = "Pocos cupos";
    } else {
        estado = "Evento lleno";
    }

    // Actualizar contadores para estadisticas
    if (cuposDisponibles > 0) {
        eventosConCupos++;
    } else {
        eventosLlenos++;
    }

    if (ev.activo === true) {
        eventosActivos++;
    } else {
        eventosInactivos++;
    }

    // Actualiza el evento con + cupos si este supera al actual
    if (cuposDisponibles > maxCuposDisponibles) {
        maxCuposDisponibles = cuposDisponibles;
        eventoConMasCupos = ev;
    }

    // Mostramos la info del evento
    console.log("----------------------------------------");
    console.log(`Evento: ${ev.nombre}`);
    console.log(`Categoría: ${ev.categoria}`);
    console.log(`Modalidad: ${ev.modalidad}`);
    console.log(`Cupos Totales: ${ev.cuposTotales}`);
    console.log(`Inscritos: ${ev.inscritos}`);
    console.log(`Cupos Disponibles: ${cuposDisponibles}`);
    console.log(`Activo: ${ev.activo ? "Sí" : "No"}`);
    console.log(`Estado: ${estado}`);
    console.log("----------------------------------------");
}


// etadiscitcas generales
console.log("==================================================");
console.log("ESTADÍSTICAS GENERALES");
console.log("==================================================");
console.log(`Eventos con cupos disponibles: ${eventosConCupos}`);
console.log(`Eventos llenos: ${eventosLlenos}`);
console.log(`Eventos activos: ${eventosActivos}`);
console.log(`Eventos inactivos: ${eventosInactivos}`);


// el evento con mas disponibilidad
console.log("==================================================");
console.log("EVENTO CON MAYOR DISPONIBILIDAD");
console.log("==================================================");
console.log(`Nombre: ${eventoConMasCupos.nombre}`);
console.log(`Categoría: ${eventoConMasCupos.categoria}`);
console.log(`Modalidad: ${eventoConMasCupos.modalidad}`);
console.log(`Cupos Disponibles: ${maxCuposDisponibles}`);


// Virtual o Híbrida
console.log("==================================================");
console.log("EVENTOS CON PARTICIPACIÓN REMOTA");
console.log("(Virtual o Híbrida)");
console.log("==================================================");

for (const ev of eventosActividad) {
    if (ev.modalidad === "Virtual" || ev.modalidad === "Híbrida") {
        console.log(`- ${ev.nombre}`);
        console.log(`  Modalidad: ${ev.modalidad}`);
    }
}


console.log("==================================================");
console.log("EVENTOS ACTIVOS CON CUPOS DISPONIBLES");
console.log("==================================================");

for (const ev of eventosActividad) {
    let cuposDisponibles = ev.cuposTotales - ev.inscritos;
    if (ev.activo === true && cuposDisponibles > 0) {
        console.log(`- ${ev.nombre}`);
        console.log(`  Cupos disponibles: ${cuposDisponibles}`);
    }
}
