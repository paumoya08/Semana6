// Variables de los días
const Lunes = "Lunes";
const Martes = "Martes";
const Miércoles = "Miércoles";
const Jueves = "Jueves";
const Viernes = "Viernes";
const Sábado = "Sabado";
const Domingo = "Domingo";

// Variable con el día actual
let hoy = Miércoles;

// Preguntas y comparaciones
console.log("¿Hoy es lunes? " + (hoy == Lunes));
console.log("¿Hoy es miércoles? " + (hoy == Miércoles));
console.log("¿Hoy es martes o miércoles? " + (hoy == Martes || hoy == Miércoles));
console.log("¿Hoy es miércoles y jueves? " + (hoy == Miércoles && hoy == Jueves));