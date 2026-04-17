---
name: epn-mobile-ux-ui
description: 'Diseña interfaces mobile tecnicas y modernas con enfoque EPN. Usar cuando se pida UX/UI profesional, jerarquia logica, accesibilidad, y estilo institucional con azul profundo, oro y rojo en apps Expo/React Native.'
argument-hint: 'Describe pantalla, objetivo, usuarios y restricciones tecnicas'
user-invocable: true
disable-model-invocation: false
---

# EPN Mobile UX/UI

## Objetivo
Crear soluciones de interfaz mobile eficientes, profesionales y verificables, aplicando un lenguaje visual tecnico-academico basado en la triada institucional:
- Azul profundo: autoridad y estructura
- Oro: enfasis y puntos de accion
- Rojo: alertas, estados criticos y dinamismo

El resultado debe priorizar jerarquia de informacion, legibilidad, accesibilidad y consistencia de implementacion.

## Cuando Usar
Usa este skill cuando el usuario solicite:
- Diseno UX/UI mobile con tono profesional analitico
- Rediseno de formularios, flujos de captura o pantallas de resumen
- Mejoras de accesibilidad visual, feedback de errores y validaciones
- Interfaces Expo/React Native con base tecnica y estetica institucional

## Entradas Recomendadas
Solicita o infiere estas entradas antes de disenar:
- Pantalla objetivo y objetivo de negocio
- Tipo de usuario y contexto de uso
- Plataforma principal: Android, iOS o ambas
- Restricciones tecnicas: librerias permitidas, rendimiento, componentes existentes
- Nivel de cambio: ajuste puntual, refactor de pantalla o flujo completo

Si faltan datos, continua con supuestos explicitos y anotados.

## Procedimiento
1. Levantamiento rapido de contexto
- Revisar componentes actuales, estilos existentes y patrones de navegacion.
- Detectar deuda UX: campos ambiguos, estados sin feedback, contrastes debiles, acciones no priorizadas.

2. Definir arquitectura visual EPN
- Establecer tokens base: color, tipografia, espaciado, radios y estados.
- Usar azul profundo como base de estructura (headers, contenedores clave, titulos).
- Reservar oro para CTA primario, indicadores de progreso o highlights.
- Limitar rojo a errores, alertas y estados destructivos.

3. Jerarquia y flujo cognitivo
- Ordenar contenido por prioridad: identificar, completar, validar, confirmar.
- Reducir carga cognitiva: labels claros, placeholders utiles, ayudas contextuales cortas.
- Garantizar continuidad entre pantallas: mismo patron para guardado, cancelacion y retorno.

4. Accesibilidad y legibilidad
- Verificar contraste minimo y tamano de tipografia legible en mobile.
- Asegurar foco visual en acciones primarias y estados de error junto al campo.
- Evitar depender solo del color: complementar con texto explicativo.

5. Implementacion tecnica
- Reusar componentes existentes antes de crear nuevos.
- En formularios, usar validacion en tiempo real y mensajes accionables.
- Para fechas, preferir selectores nativos y normalizar formato de datos.
- Mantener cambios acotados, sin romper APIs publicas ni estilos globales sin necesidad.

6. Verificacion de calidad
- Ejecutar lint y pruebas disponibles.
- Revisar consistencia entre UI y reglas de negocio.
- Confirmar comportamiento en estados vacios, error y exito.

## Logica de Decisiones
- Si la pantalla tiene alta densidad de campos:
  aplicar agrupacion por secciones y subtitulos funcionales.
- Si hay errores frecuentes de entrada:
  mover validacion a tiempo real y usar mensajes especificos por campo.
- Si el flujo tiene acciones criticas:
  reforzar jerarquia de CTA (oro para primario, neutro para secundario, rojo solo destructivo).
- Si se detecta inconsistencia entre pantallas:
  priorizar estandarizacion de componentes base antes de nuevos estilos.

## Criterios de Completitud
Se considera terminado cuando:
- La pantalla refleja claramente la triada EPN sin sobrecarga visual.
- La jerarquia de informacion y acciones es evidente en menos de 5 segundos.
- Los estados de error, vacio y exito tienen feedback explicito.
- Se cumple accesibilidad basica de contraste y legibilidad.
- El codigo compila y pasa lint sin errores nuevos.

## Formato de Entrega Esperado
Entregar siempre:
- Resumen de solucion implementada
- Archivos tocados
- Justificacion UX de decisiones clave
- Resultado de validacion tecnica (lint/tests)
- Riesgos residuales y siguiente mejora recomendada

## Prompts de Ejemplo
- Disena la pantalla de registro de experiencia laboral con estilo EPN y validacion en tiempo real.
- Redisenar formulario de educacion para reducir errores de entrada y mejorar accesibilidad.
- Estandariza los componentes de input, fecha y botones usando jerarquia visual institucional.
