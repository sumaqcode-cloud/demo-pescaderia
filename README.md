# Pescadería El Marino — Plantilla demo

Landing page para negocio local, hecha con **HTML, CSS y JavaScript puro** (sin frameworks ni dependencias).

**Estilo:** Costero en azul marino, espuma y coral, con pizarra de tiza.

## Qué incluye
- **Pizarra del día** con precio por kilo y estado (Hay / Pocos / Agotado) y la fecha de hoy automática.
- **Arma tu pedido**: cantidad por kilo (de 0,5 en 0,5) o por docena y tipo de corte (entero, fileteado, para cebiche…). Calcula el total y envía el pedido completo por WhatsApp con delivery o recojo.
- Guía "¿Qué pescado uso para…?" (cebiche, sudado, frito, horno).
- Ilustraciones marinas en SVG (no requiere fotos).
- Botón flotante y enlaces a **WhatsApp** con mensajes ya escritos.
- Menú móvil, diseño adaptable a celular, tablet y escritorio, y animaciones suaves (se desactivan si el usuario prefiere menos movimiento).
- Mapa de Google, horarios y redes sociales.

## Cómo personalizar
Todo se edita en **`config/site-config.js`**, sin tocar el HTML:

- Nombre, teléfono, WhatsApp (`whatsapp: '51XXXXXXXXX'`), correo, dirección y horarios.
- `openingHours`: horario real para el indicador *Abierto / Cerrado* (0 = domingo).
- `social`: deja el valor vacío (`''`) para ocultar una red.
- `catch`: la pizarra del día. Cambia `status` a `ok`, `low` u `out` cada mañana.
- `arrivalTime` (hora en que llegó la pesca), `deliveryNote` y `guide`.
- `messages`: textos que se envían por WhatsApp.

Los colores y la tipografía están al inicio de `css/style.css` (variables `:root`).

## Estructura
```
index.html
config/site-config.js   ← datos del negocio
css/style.css           ← estilos
css/responsive.css      ← celular y tablet
js/main.js              ← menú, WhatsApp, horario, formularios (común)
js/catalog.js           ← secciones propias de este rubro
js/contact.js           ← ayudas del formulario
assets/                 ← logo e ilustraciones
```

## Publicar
Sube la carpeta tal cual (con `index.html` en la raíz) a GitHub y conéctala a Cloudflare Pages: sin comando de build y con el directorio de salida `/`.

---
Negocio ficticio de demostración · Plantilla de [SumaqCodeStudio](https://sumaqcodestudio.com/)
