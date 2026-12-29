# umh8259 · Técnicas estadísticas para el aprendizaje I

Laboratorios interactivos de apoyo a **Técnicas estadísticas para el aprendizaje I** (UMH 8259, obligatoria, 6 ECTS), Máster Universitario en Estadística Computacional y Ciencia de Datos para la Toma de Decisiones, Universidad Miguel Hernández de Elche. Un solo fichero (`index.html`): funciona en el navegador, sin cuenta, sin servidor y sin clave de IA.

**Usar la app:** https://campusia-mastercienciadatos.github.io/umh8259/

**Idiomas:** español (por defecto), inglés y portugués (`?lang=en`, `?lang=pt`). Un laboratorio se abre con `?lab=<id>` (`sorpresa`, `distri`, `estima`, `interv`, `raros`, `falta`, `ejes`, `grupos`).

> *English summary.* Eight labs on probability and unsupervised learning: measure surprise, choose distributions, compare estimators, launch a hundred intervals, catch hidden outliers, fill gaps, turn axes and group points. First you predict, then you check, and then you practise with challenges marked by code. Works without an AI key.

## Qué hace

Cada laboratorio sigue el ciclo **predice** (pre-test; el simulador está bloqueado hasta entonces) → **experimenta** (con desafíos que comprueba el código) → **explica** → **practica** (retos generados y corregidos por código). El **simulacro** mezcla retos de todos los laboratorios.

| Laboratorio | Qué se hace | Retos de práctica | Desafíos |
|---|---|---|---|
| ¿Cuánto te sorprende? | Reparte probabilidades y mira cuántas preguntas hacen falta. | 4 tipos | 3 |
| Cuatro formas de azar | Cambia los parámetros y calcula la probabilidad de un tramo. | 4 tipos | 3 |
| Apuntar y agrupar | Repite el muestreo 400 veces y mira dónde cae cada estimador. | 4 tipos | 3 |
| Los que aciertan y los que no | Lanza muchos intervalos y usa los mismos para contrastar. | 4 tipos | 3 |
| Raro sin parecerlo | Coloca tres puntos y engaña a los detectores. | 4 tipos | 3 |
| Rellenar sin inventar | Quita datos de tres maneras y arréglalo de cuatro. | 4 tipos | 3 |
| Busca el mejor eje | Gira una recta hasta que recoja casi toda la variación. | 4 tipos | 3 |
| Asignar, mover, repetir | Mueve los centros de k-medias y descubre cuándo se atasca. | 4 tipos | 3 |

Además: ruta adaptativa explicada (BKT con olvido), repaso espaciado e intercalado (Leitner), progreso con ganancia de Hake, código equivalente en Python o R, panel del profesorado (`labs.json` validado y análisis de registros anónimos) y ejemplo de demostración.

## Relación con la guía docente

Los resultados de aprendizaje se copian literalmente de la guía de la UMH (validada el 29/06/2026, curso 2026-27); la traducción al portugués es del equipo. **Los temas, textos, retos, pistas y parámetros son propuestas pendientes de revisión por el profesorado**, y la app lo indica en pantalla.

- La guía tiene cinco unidades y once resultados de aprendizaje; los ocho laboratorios cubren las cinco unidades.
- El examen teórico pesa un 65 % y el práctico un 35 %, con un mínimo de 4 en cada uno. No hay evaluación continua: la app ofrece práctica corregida antes del examen.
- Seis de los once resultados empiezan por «conocer», que no es observable; la app los concreta en acciones que se pueden comprobar.
- En la guía en inglés, el resultado sobre la entropía de Shannon está sin traducir; la app lo reproduce tal cual y añade su versión observable en los tres idiomas.
- El orden de los resultados no sigue el de las unidades.

## Límites

- No ejecuta R: los cálculos se hacen en el navegador y el código se muestra para copiarlo.
- Los datos tienen dos dimensiones; con muchas variables aparecen dificultades que aquí no se ven.
- No trabaja análisis factorial, correspondencias, mezclas de distribuciones ni agrupamiento por densidad.
- La estimación robusta de la dispersión es una versión reducida del método publicado.
- La detección de conceptos busca palabras; no evalúa si el razonamiento es correcto. El filtro del tutor reduce, no elimina, el riesgo de que revele la respuesta.
- No se ha probado con una clave de IA real ni con estudiantes: no hay datos sobre su efecto en el aprendizaje.

## IA y privacidad

La IA es opcional. Con la clave propia del estudiante (OpenAI, Google Gemini o Anthropic Claude) se activa un tutor socrático inspirado en Kestin et al. (2025, doi:10.1038/s41598-025-97652-6): recibe la solución para orientar y el código quita las frases que la revelen. No pone notas. Todo lo demás se queda en el navegador; antes del primer envío se muestra lo que sale, con correos, teléfonos e identificadores enmascarados (no los nombres propios). El registro para investigación es voluntario y anónimo; publicar resultados exige la aprobación del órgano de ética, consentimiento informado y RGPD.

## Desarrollo

`python3 build.py` monta `index.html`; `node tests/retos_test.cjs` y `node tests/dominio_test.cjs` prueban la lógica. Para adaptarla: `app.json`, `src/curriculum.js` y `src/labs.js`.

## Autoría, licencia y cita

- Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)), Universidad Miguel Hernández de Elche
- María Belén Pérez Sánchez ([0000-0002-1109-3789](https://orcid.org/0000-0002-1109-3789)), Universidad Miguel Hernández de Elche
- Raúl Moragues Moncho ([0000-0003-0380-7910](https://orcid.org/0000-0003-0380-7910)), Universidad Miguel Hernández de Elche

Licencia MIT (`LICENSE`). Cita: Borrás Rocher, F., Pérez Sánchez, M., Moragues Moncho, R. (2026). *umh8259: interactive labs for Statistical techniques for learning I (UMH Master's Degree in Computational Statistics and Data Science for Decision Making)* (versión 1.0.0) [Software]. https://doi.org/10.5281/zenodo.25769843 Metadatos en `CITATION.cff`.
