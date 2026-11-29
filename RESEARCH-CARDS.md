# Investigaciones y publicaciones

Las fichas completas están en `research-es.html` y `research.html`. La portada enlaza a cada publicación.

Para editar o añadir una publicación, actualiza `research-data.json`. Cada registro contiene el enlace original, la autoría y el contenido en español e inglés. Los informes de saneamiento acreditan a Andrés Soto Ticse como autor principal, conforme a su indicación. La publicación sobre aerolíneas conserva los coautores del PDF original.

Desde la raíz del repositorio, ejecuta:

```sh
node scripts/build-research.cjs
```

El script genera las páginas de investigación y actualiza la sección de publicaciones de la portada. Edita los datos antes de regenerar, ya que las fichas HTML generadas se sobrescriben. Asigna un `id` único a cada nuevo registro para mantener enlaces directos estables.

El diseño está en `assets/css/research.css`. Las fichas ocupan todo el ancho de lectura y mantienen los párrafos justificados. Los enlaces a Google Docs conservan los permisos de acceso de los documentos originales.

Las fichas con `documentationPending: true` se muestran como pendientes de documentación. Usa `url: null` cuando no exista un enlace público verificado. `sourceNote`, dentro de cada idioma, explica cómo se presenta un manuscrito o una herramienta local sin solicitar de nuevo una fuente ya consultada. `sourceLabel` permite que el botón de una herramienta diga «Abrir Visor Público» en lugar de «Leer documento original». El estado `preliminary` identifica resultados preliminares, `review` un trabajo en revisión, `prototype` un prototipo público y `local` una herramienta local.

Las fichas de Visor Público, Ressi, ML, cloración/ATM y EDAS utilizan el contexto recuperado de los proyectos y chats de trabajo. Talleres PFC y SFTP quedan retirados hasta que existan informes finales.

Fuentes utilizadas para la actualización:

- Visor Público: informe final y brief revisado de noviembre de 2026, documentación del aplicativo y el chat «Publicar Visor Público en Netlify». El enlace público fue comprobado. El piloto municipal propuesto se distingue del prototipo disponible.
- Ressi: README del scraper y el chat «Revisa endpoints del scraper SSI-RE(». La comprobación de 22 bloques corresponde al CUI 2443481 y a la revisión documentada del 5 de octubre de 2026. La herramienta se ejecuta localmente; no se enlaza el repositorio privado.
- ML: manuscrito `1410 ML.docx`, capítulos de metodología y resultados y cierre de metodología principal. Se usan las cifras corregidas: 7.874 sistemas evaluables en 2025 y 468 casos detectados al priorizar 788, en lugar de los resultados de versiones anteriores.
- Cloración/ATM: chat «Construye estadística descriptiva» y salidas descriptivas DATASS. Se conserva la definición posterior de práctica de cloración y supervisión municipal (`p315a` y `p226`), diferenciándola de las primeras variables reconstruidas. No se transfieren estimaciones sobre ONG ni resultados de la nota Water For People.
- EDAS: chat «Evalúa tesis sobre EDAS y cloración» y su planteamiento de asignación por distancia y Huff. Se mantiene la etiqueta de resultados preliminares y no se presenta la asignación espacial como domicilio observado del paciente.

