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

let eventosDisponibles = 0
let eventosLlenos = 0
let eventosActivos = 0
let eventosInactivos = 0

let mayorEvento = "";
let mayorCupos = 0;

//for de arriba normal, el de abajo for each

for(const evento of eventos){

    let cuposDisponibles = evento.cuposTotales - evento.inscritos;

    let estado = "";

    if(cuposDisponibles > 10){
        estado = "Disponible";
    }else if(cuposDisponibles > 0){
        estado = "Pocos cupos";
    }else{
        estado = "Evento lleno";
    }

    console.log("--------------------------------");
    console.log("Evento: " + evento.nombre);
    console.log("Categoría: " + evento.categoria);
    console.log("Modalidad: " + evento.modalidad);
    console.log("Cupos disponibles: " + cuposDisponibles);
    console.log("Estado: " + estado);

    if(cuposDisponibles > 0){
        eventosDisponibles++;
    }else{
        eventosLlenos++;
    }

    if(evento.activo){
        eventosActivos++;
    }else{
        eventosInactivos++;
    }

    if(cuposDisponibles > mayorCupos){
        mayorCupos = cuposDisponibles;
        mayorEvento = evento.nombre;
    }
}
console.log("================================");
console.log("Estadisticas generales");
console.log("================================");

console.log("Total de eventos: " + eventos.length);
console.log("Eventos con cupos disponibles: " + eventosDisponibles);
console.log("Eventos llenos: " + eventosLlenos);
console.log("Eventos activos: " + eventosActivos);
console.log("Eventos inactivos: " + eventosInactivos);

console.log("================================");
console.log("Evento con mayor disponibilidad");
console.log("================================");

console.log("Nombre: " + mayorEvento);
console.log("Cupos disponibles: " + mayorCupos);

console.log("================================");
console.log("Eventos con participación remota");
console.log("================================");

for(const evento of eventos){

    if(evento.modalidad === "Virtual" ||
       evento.modalidad === "Híbrida"){

        console.log(evento.nombre);
    }
}
console.log("================================");
console.log("Eventos con cupos activos");
console.log("================================");

for(const evento of eventos){

    let cuposDisponibles = evento.cuposTotales - evento.inscritos;

    if(evento.activo && cuposDisponibles > 0){
        console.log(evento.nombre);
        console.log("Cupos disponibles: " + cuposDisponibles);
    }
}