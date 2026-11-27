# Change Color

Generador de paletas de colores — Proyecto Integrador Módulo 1 de Henry. Autor: Juan Aponte.

**Demo:** https://juansebap.github.io/ProyectoM1_JuanAponte/

## Uso

Selecciona 6, 8 o 9 colores y el formato HEX, HSL o RGBA. Pulsa Generar nueva paleta, copia los códigos o bloquea colores para conservarlos al regenerar. La barra espaciadora genera una paleta cuando el foco está en el cuerpo de la página.

## Ejecutar

Clona o descarga el repositorio y abre `Desarrollo/index.html` en un navegador. Para comprobar el portapapeles usa GitHub Pages (HTTPS) o un servidor local en localhost. No requiere instalar dependencias.

## Decisiones técnicas

HTML semántico, CSS Grid y Flexbox, JavaScript Vanilla con objetos, arrays, ciclos y eventos. Los colores se generan en HSL y se convierten a RGB y HEX. La interfaz utiliza tonos pastel y diseño adaptable.

## Despliegue

En Settings > Pages selecciona GitHub Actions. El workflow `.github/workflows/deploy.yml` publica la carpeta Desarrollo cuando se actualiza main o se ejecuta manualmente.

## Limitaciones y mejoras

Al reducir la cantidad pueden eliminarse colores bloqueados; el atajo depende del foco y los mensajes pueden mantenerse después de cambiar el formato. Se priorizó mejorar la legibilidad sin modificar estas conductas.

## Documentación

- [Uso de IA y decisiones](Documentacion/Uso_IA.md)
