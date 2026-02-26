# Justificación de la metodología utilizada

Para el desarrollo de este proyecto se implementó una landing page de la aplicación SmartBudget utilizando tecnologías fundamentales del desarrollo front-end, siguiendo los requisitos establecidos en la consigna del módulo.

## HTML5 semántico
Se utilizó HTML5 semántico para estructurar el contenido. Se emplearon etiquetas como `header`, `main`, `section` y `footer`, lo que permite separar correctamente las partes principales de la interfaz y facilita la lectura del código. Además, se agregaron comentarios que identifican los componentes principales.

## Metodología CSS (BEM)
Se aplicó la metodología BEM (Block, Element, Modifier) para organizar las clases CSS de forma clara. Por ejemplo, se utilizaron clases como `header`, `header__link` y `stat__value`, lo que permite identificar fácilmente a qué componente pertenece cada estilo. Esto ayuda a mantener el código más ordenado y fácil de modificar.

## SASS con estructura 7-1
Se utilizó SASS con estructura 7-1 para separar los estilos por categorías (variables, base, layout, componentes, páginas y vendors). Esto permite mantener el proyecto modular, con archivos más pequeños y organizados. Luego, los estilos se compilaron en un archivo CSS final que se carga en la página.

## Layout, modelo de cajas y responsividad
Para el layout se aplicó el modelo de cajas y un diseño responsivo. Se usó el sistema de grillas de Bootstrap y media queries para adaptar la interfaz a distintos tamaños de pantalla (escritorio, tablet y móvil).

## Bootstrap 4
Se integró Bootstrap 4 para utilizar componentes como `navbar`, `cards`, `nav-pills` (tabs), `buttons`, `forms` y `modals`. En esta entrega se incluyó Bootstrap de forma local para que el proyecto funcione sin depender de conexión a internet, manteniendo el uso de componentes solicitados.

## Conclusión
En resumen, el proyecto cumple con el uso de HTML5 semántico, metodología BEM, SASS con estructura 7-1, layout responsivo y Bootstrap 4, con código organizado y comentado.
