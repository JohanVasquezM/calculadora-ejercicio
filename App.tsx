import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { calculateExercise } from './calcularEjercicio'

export default function App() {
  /*pasan los datos de ejemplo:un arreglo de horas de entrenamiento y el objetivo.
resultado: almacena el objeto devuelto por calcularEjercicio.*/
  const resultado = calculateExercise([3, 0, 2, 4.5, 0, 3, 1], 2)

  return (
    <View style={estilos.contenedor}>
      <Text>Resultado del análisis:</Text>
      <Text>Período: {resultado.diasTotales} días</Text>
      <Text>Días de entrenamiento: {resultado.diasEntrenamiento}</Text>
      <Text>Promedio diario: {resultado.promedio.toFixed(2)} horas/día</Text>
      <Text>Objetivo: {resultado.objetivo} horas/día</Text>
      <Text>¿Objetivo cumplido?: {resultado.exito ? 'Sí' : 'No'}</Text>
      <Text>Calificación: {resultado.calificacion}</Text>
      <Text>Comentario: {resultado.descripcionCalificacion}</Text>
    </View>
  );
}

//StyleSheet.create(): Metodo especial de React Native para crear estilos
const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
  }
  })
