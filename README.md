# Jhere.dev · Portfolio personal

Portfolio de **Jheremi**, desarrollador Full Stack junior. Web de una sola página con tema oscuro (negro, índigo y rosa), animaciones suaves y formulario de contacto que envía los mensajes por correo.

## Qué incluye

- **Hero** con foto, presentación y llamadas a la acción.
- **Stack** de tecnologías en carrusel (Frontend, Backend, IA).
- **Sobre mí** con rasgos personales y aficiones.
- **Proyectos** con capturas en pase automático y enlaces a demo o código:
  - Raíces y Alas: SPA en React para un gabinete pedagógico.
  - Barber API: gestión de una barbería con Java y Spring Boot.
  - Nexus Inmobiliaria: web de bienes raíces en PHP con MVC propio.
- **En desarrollo**: lo que viene a continuación.
- **Contacto** con validación y botón de descarga del CV.

## Tecnologías

React 19 · Vite 7 · JavaScript (JSX) · CSS plano con variables. Sin router, sin librería de estado y sin Tailwind.

## Arrancar en local

Requiere [Node.js](https://nodejs.org) 20.19 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:5173.

| Comando           | Qué hace                                      |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo                        |
| `npm run build`   | Versión final optimizada en `dist/`           |
| `npm run preview` | Sirve `dist/` para revisar la versión final   |

## Formulario de contacto

Usa [Formspree](https://formspree.io) (gratis) para enviar el mensaje a tu correo.

1. Crea un formulario en Formspree con tu correo.
2. Copia `.env.example` como `.env`.
3. Pon el ID: `VITE_FORMSPREE_ID=xxxxxxx`.
4. Reinicia `npm run dev`. En el hosting, añade la misma variable de entorno.

Sin ID, el envío se simula y se muestra en la consola del navegador.

Validación en el navegador: correo con formato válido, nombre y apellidos solo con letras, mensaje de hasta 2000 caracteres, limpieza de HTML y caracteres de control, campo trampa para bots y espera de 30 s entre envíos. Es una protección básica: el filtrado real del lado servidor lo hace Formspree, ya que la web no tiene backend ni base de datos.

## Dónde cambiar las cosas

| Quiero cambiar…                         | Archivo                                    |
| --------------------------------------- | ------------------------------------------ |
| Textos, enlaces, proyectos, aficiones   | `src/data/content.js`                      |
| Foto de perfil                          | `public/foto.jpg` (`profile.photo`)        |
| CV descargable                          | `public/CV_Jheremi_Loachamin.pdf` (`profile.cv`) |
| Capturas de proyectos                   | `public/proyectos/` (`images` en content)  |
| Colores, fuentes y animaciones          | `src/index.css` (variables en `:root`)     |
| Logos de tecnologías y aficiones        | `src/components/TechLogos.jsx`, `Icons.jsx`|
| Logo de la marca y favicon              | `src/components/Logo.jsx`, `public/`       |

## Estructura

```
src/
├── App.jsx                  Composición de la página
├── index.css                Estilos, animaciones y responsive
├── data/content.js          Todo el contenido editable
├── hooks/useScrollReveal.js Animación de scroll para navegadores sin soporte nativo
└── components/              Hero, Stack, About, Projects, Contact, Navbar, Footer...
public/                      Foto, CV, logo, favicon y capturas
```

## Accesibilidad

Respeta `prefers-reduced-motion`, tiene foco visible, textos alternativos y etiquetas en el formulario.
