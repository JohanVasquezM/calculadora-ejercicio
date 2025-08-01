 //Tipado estatico: Asegura que los datos devueltos por la función tengan siempre esta forma específica, y ayuda a prevenir errores.
export type ResultadoEjercicio = {
  diasTotales: number
  diasEntrenamiento: number
  exito: boolean
  calificacion: number
  descripcionCalificacion: string
  objetivo: number
  promedio: number
}

export function calculateExercise(horasDiarias: number[], objetivo: number): ResultadoEjercicio { //Tipo de retorn(ResultadoEjercicio) Especifica que esta función devuelve un objeto con la forma declarada antes.
  //Parámetros con tipos.
  //horasDiarias: arreglo de números que representa las horas de ejercicio por día.
  const diasTotales = horasDiarias.length //Propiedad .length: Devuelve la cantidad total de elementos en un array. usado para saber cuántos valores hay en horasDiarias.
  
  //cuenta cuántos días se entrenó realmente.
  const diasEntrenamiento = horasDiarias.filter(h => h > 0).length /*.filter(): Método que recorre un arreglo y retorna un nuevo arreglo con los valores que cumplan una condición.
   Función flecha (h => h > 0): Filtra solo los días en los que se hizo más de 0 horas de ejercicio.*/
  const horasTotales = horasDiarias.reduce((suma, h) => suma + h, 0) //.reduce(): Metodo que recorre el arreglo y acumula todos los valores en una sola variable.
  //suma es el acumulador, h es el valor actual.
//el 0 al final es el valor inicial de la suma.

//Calcula el promedio de horas diarias durante la semana.
  const promedio = horasTotales / diasTotales

  /*Comparador lógico (>=): Compara si el promedio es mayor o igual al objetivo.
devuelve true o false.*/
  const exito = promedio >= objetivo

  let calificacion: number
  let descripcionCalificacion: string


  /*Condicional if - else if - else: Evalúa varias situaciones posibles.
Multiplicación de referencia (objetivo * 0.75): Usa un umbral del 75% para definir si se está cerca del objetivo.*/
  if (promedio >= objetivo) {
    calificacion = 3
    descripcionCalificacion = '¡Muy bien! Cumpliste el objetivo'
  } else if (promedio >= objetivo * 0.75) {
    calificacion = 2
    descripcionCalificacion = 'No está mal, pero podrías mejorar'
  } else {
    calificacion = 1
    descripcionCalificacion = 'Poco ejercicio, ¡debes esforzarte más!'
  }


  //Return de objeto: Devuelve todos los datos calculados a quien llame a la función.
  return {
    diasTotales,
    diasEntrenamiento,
    exito,
    calificacion,
    descripcionCalificacion,
    objetivo,
    promedio
  }
}
