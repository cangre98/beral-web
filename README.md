# Sitio web de Beral (Beral Technology SAS)

Un solo dominio, **beraltech.com**, con dos divisiones:

| Dirección | Qué es |
|---|---|
| `beraltech.com` | Portal de entrada: el visitante elige a qué división ir |
| `beraltech.com/tech/` | **Beral Tech**: software, páginas web, apps y consultoría TI |
| `beraltech.com/live/` | **Beral Live**: agencia de TikTok LIVE, grupos de lives y streaming |

## Estructura

```
├── index.html            ← portal (raíz del dominio)
├── tech/index.html       ← Beral Tech
├── live/index.html       ← Beral Live
├── 404.html              ← página de error
├── robots.txt            ← permisos para Google
├── sitemap.xml           ← mapa del sitio para Google
├── CNAME                 ← dominio para GitHub Pages
├── .nojekyll             ← publica los archivos tal cual, sin procesarlos
└── assets/
    ├── css/base.css      ← estilos compartidos (botones, menú, formularios, footer)
    ├── css/portal.css    ← estilos del portal
    ├── css/tech.css      ← colores y secciones de Beral Tech
    ├── css/live.css      ← colores y secciones de Beral Live
    ├── js/main.js        ← menú móvil, animaciones y formularios → WhatsApp
    └── img/              ← favicons e imágenes para compartir (og-*.jpg)
```

Es HTML, CSS y JavaScript puros: no requiere instalar nada ni base de datos.

## Cómo se publica

El sitio se publica gratis con **GitHub Pages** desde el repositorio
[`cangre98/beral-web`](https://github.com/cangre98/beral-web) (rama `main`, carpeta raíz).
Cada cambio que se sube a `main` queda en línea en beraltech.com en uno o dos minutos.

- El archivo `CNAME` le dice a GitHub que el dominio es `beraltech.com`: no lo borres.
- El dominio sigue registrado en **Porkbun**; allí están los registros DNS que apuntan a
  GitHub (cuatro registros `A` a `185.199.108-111.153` y `www` como `CNAME` a
  `cangre98.github.io`). El certificado HTTPS lo emite GitHub automáticamente.

Para hacer un cambio:

1. Edita los archivos (o pídeselo a Claude).
2. Guarda el cambio en git y súbelo:

```powershell
git add -A
git commit -m "Describe el cambio"
git push
```

Si algo sale mal, en GitHub se puede volver a cualquier versión anterior.

## Verlo en tu computador

Doble clic en `index.html` funciona. Para verlo igual que en internet, desde esta carpeta:

```powershell
python -m http.server 8090
```

y abre http://localhost:8090

## Subdominios (opcional)

Si más adelante quieres `live.beraltech.com` (por ejemplo, para la bio de TikTok), lo más
sencillo es crear en Porkbun una redirección (URL forwarding) del subdominio hacia
`https://beraltech.com/live/`. Así el contenido y el posicionamiento siguen en un solo sitio.

## Qué personalizar

| Dato | Dónde cambiarlo |
|---|---|
| Número de WhatsApp de los formularios | atributo `data-whatsapp="573105745220"` en el `<form>` de `tech/index.html` y `live/index.html` (formato: 57 + número, sin espacios) |
| Enlaces de WhatsApp, teléfono y correo | buscar `573105745220`, `573046549178` y `jhbermeop@gmail.com` en los tres HTML |
| Colores de cada división | variables al inicio de `assets/css/tech.css` y `assets/css/live.css` |
| Tecnologías que manejan | sección `#tecnologias` de `tech/index.html` |
| Imágenes al compartir el enlace | `assets/img/og-portal.jpg`, `og-tech.jpg`, `og-live.jpg` (1200 × 630) |

### Pendientes recomendados

1. **Correo corporativo**: crea `contacto@beraltech.com` (Porkbun permite reenviarlo gratis
   a tu Gmail) y reemplaza el Gmail en los tres archivos.
2. **Redes sociales**: agrega los enlaces de TikTok, Instagram y LinkedIn de cada división en el footer.
3. **Revisa los textos**: los servicios, la lista de tecnologías, las preguntas frecuentes y
   los requisitos de Beral Live están redactados como propuesta; ajústalos a lo que realmente ofrecen.
4. **Dirección**: por privacidad, el sitio solo muestra "Ibagué, Tolima". Si quieres mostrar la
   dirección completa, agrégala en la sección de contacto.
5. Las cifras que aparecen en las ilustraciones (por ejemplo "1,2 mil" o "Sprint 4 de 5") son
   decorativas, no datos reales.
6. **Google**: registra el sitio en Google Search Console (envía `https://beraltech.com/sitemap.xml`)
   y crea el Perfil de Empresa en Google para aparecer en Maps en búsquedas de Ibagué.
