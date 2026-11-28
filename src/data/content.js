// =========================================================
// Todo el contenido editable del porfolio está aquí.
// Cambia textos, enlaces y proyectos sin tocar los componentes.
// =========================================================

export const profile = {
  name: 'Jheremi',
  role: 'Desarrollador Full Stack · Junior',
  // Pon tu foto en /public (p. ej. /public/foto.jpg) y escribe aquí '/foto.jpg'
  photo: '/foto.jpg',
  email: 'jheremisj9695@gmail.com',
  linkedin: 'https://www.linkedin.com/in/TU-USUARIO',
  // Número con prefijo de país y sin espacios ni "+", p. ej. 34600111222
  whatsapp: 'https://wa.me/34000000000',
  // Pon tu CV en /public (p. ej. /public/cv.pdf) y escribe aquí '/cv.pdf'
  cv: '/CV_Jheremi_Loachamin.pdf',
  available: true,
}

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#contacto', label: 'Contacto' },
]

// "logo" debe coincidir con una clave de components/TechLogos.jsx
export const stackRows = [
  {
    label: 'Frontend',
    items: [
      { logo: 'html', name: 'HTML5', desc: 'Estructura semántica' },
      { logo: 'css', name: 'CSS3', desc: 'Estilos y animación' },
      { logo: 'js', name: 'JavaScript', desc: 'Lenguaje base' },
      { logo: 'react', name: 'React', desc: 'Framework frontend' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { logo: 'node', name: 'Node.js', desc: 'APIs y backend' },
      { logo: 'php', name: 'PHP', desc: 'Lógica de servidor' },
      { logo: 'java', name: 'Java', desc: 'POO - Backend Puro' },
    ],
  },
  {
    label: 'IA',
    items: [
      { logo: 'claude', name: 'Claude Code', desc: 'Desarrollo asistido por IA' },
      { logo: 'agent', name: 'Programación agéntica', desc: 'Agentes que planifican y ejecutan' },
      { logo: 'skills', name: 'Skills', desc: 'Capacidades reutilizables' },
      { logo: 'mcp', name: 'MCPs', desc: 'Conexión con herramientas' },
    ],
  },
]

// image: ruta a una captura en /public (p. ej. '/proyectos/agenda.jpg').
// Si la dejas vacía se muestra la previsualización dibujada ("mock").
export const projects = [
  {
    title: 'Raíces y Alas',
    description:
      'Gestión de un gabinete pedagógico: alumnos, calendario de sesiones, informes y equipo de profesionales, sobre una API REST propia.',
    tags: ['React', 'API REST', 'SPA'],
    images: ['/proyectos/raices-dashboard.png', '/proyectos/raices-login.png', '/proyectos/raices-alumno.png'],
    gradient: 'linear-gradient(135deg, #052e2b, #14532d)',
    demo: 'https://proyecto-3-master-full-stack-fronte.vercel.app/login',
    code: '',
  },
  {
    title: 'Barber API',
    description:
      'Gestión de una barbería: clientes, citas y servicios, con arquitectura por capas (Controller, DAO), base de datos y despliegue en la nube.',
    tags: ['Java', 'Spring Boot', 'Render'],
    images: ['/proyectos/barber-inicio.png', '/proyectos/barber-servicios.png', '/proyectos/barber-reservas.png'],
    gradient: 'linear-gradient(135deg, #1c1917, #713f12)',
    demo: 'https://barberapi-intermodular.onrender.com/',
    code: '',
  },
  {
    title: 'Nexus Inmobiliaria',
    description:
      'Web de bienes raíces en PHP con un MVC hecho a mano: listado de propiedades, blog, contacto por email y panel privado para gestionarlo todo.',
    tags: ['PHP', 'MVC', 'MySQL'],
    images: ['/proyectos/nexus-inicio.png', '/proyectos/nexus-anuncios.png', '/proyectos/nexus-blog.png'],
    gradient: 'linear-gradient(135deg, #0f172a, #4d7c0f)',
    demo: '',
    code: 'https://github.com/DevJhere/Project-Nexus-Inmobiliaria-MVC',
  },
]

export const inDevelopment = [
  {
    title: 'Mercado Local',
    description: 'Marketplace para que los comercios del barrio vendan online sin pagar comisiones abusivas.',
    stack: 'React · Node.js · Stripe',
  },
  {
    title: 'Repaso',
    description: 'Sube tus apuntes y genera tarjetas de estudio automáticamente con IA para repasar antes de un examen.',
    stack: 'React · Node.js · API de Claude',
  },
  {
    title: 'DevLog',
    description: 'Mi blog técnico: lo que aprendo cada semana, contado sin humo y con el código que lo demuestra.',
    stack: 'React · Markdown · Node.js',
  },
]

export const traits = ['Curioso', 'Constante', 'Buen compañero', 'Detallista']

// icon: gamepad | music | cook | book (ver components/Icons.jsx)
export const hobbies = [
  { icon: 'gamepad', title: 'Videojuegos', text: 'Es mi momento de relajación. Adentrandome en un mundo dónde puedo ser una parte de mí.', color: '#a5a6ff', bg: 'rgba(99,102,241,.16)' },
  { icon: 'music', title: 'Música', text: 'Siempre con auriculares mientras programo. Numerosas playlist interminables pasan por mis oidos.', color: '#f9a8d4', bg: 'rgba(236,72,153,.14)' },
  { icon: 'cook', title: 'Cocina', text: 'La buena comida no podría faltar en mi día a día. Me gusta comer siempre diferente.', color: '#5eead4', bg: 'rgba(45,212,191,.14)' },
  { icon: 'family', title: 'Familia', text: 'Padre de familia y marido, siempre hay que sacar tiempo de donde no hay para ser felices.', color: '#fcd34d', bg: 'rgba(251,191,36,.12)' },
]
