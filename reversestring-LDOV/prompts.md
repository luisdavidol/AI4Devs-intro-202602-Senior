# Prompts (Reverse String - LDOV)

## Chatbot usado
ChatGPT

## Prompt final
Eres un senior frontend developer. Debo resolver el ejercicio del repo AI4Devs-intro-202602-Senior: crear una web con lógica en JavaScript que invierta el orden de una cadena. Ejemplo: AI4Devs → sveD4IA.

Restricciones obligatorias:
1) Debes basarte en los seed files provistos en template/index.html y template/script.js.
2) La entrega será una carpeta copiada desde template y renombrada a: reversestring-LDOV (usa estas iniciales tal cual).
3) No uses librerías externas (solo HTML/CSS/JS vanilla).
4) No modifiques nada fuera de mi carpeta reversestring-LDOV.
5) La solución debe funcionar abriendo index.html en el navegador (sin build tools).

Requerimiento funcional:
- Campo de texto para ingresar la cadena.
- Botón “Invertir”.
- Área donde se muestre el resultado invertido.
- Al presionar el botón (y opcionalmente Enter), se muestra la cadena invertida.
- Si el input está vacío: mostrar un mensaje amigable o devolver vacío sin romper la UI.
- Preservar mayúsculas/minúsculas y símbolos tal cual, solo invirtiendo el orden.

Formato de entrega:
- Contenido final completo de reversestring-LDOV/index.html y reversestring-LDOV/script.js.
- Archivo reversestring-LDOV/prompts.md con prompt(s), chatbot y resumen.
- Texto corto para comentario del Pull Request incluyendo el Prompt final.

## Resumen de implementación
- UI simple con input, botones (Invertir/Limpiar) y sección de resultado.
- Lógica en JS con función `reverseString(str)` usando `split('').reverse().join('')`.
- Manejo de input vacío mostrando mensaje de error sin romper la página.
- Soporte para Enter (invertir) y Escape (limpiar).

## Mejora solicitada (nivel extra)
- El botón **Invertir** se muestra solo cuando el texto (trim) tiene más de 3 caracteres.
- El resultado se actualiza **en tiempo real** al escribir (evento `input`), sin depender del botón.