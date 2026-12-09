// Desde cuándo cuentan los años de experiencia de «Sobre mí» (src/i18n/ui.js): la experiencia
// más antigua de la lista de abajo, las prácticas de mayo de 2024. Año y mes.
export const EXPERIENCE_START = '2024-05'

// Años completos desde EXPERIENCE_START hasta hoy. Se calcula al compilar, como el año del pie:
// si pasa un tiempo sin publicar, la web se queda corta («más de 2» cuando ya son 3) hasta el
// siguiente pnpm build, pero nunca dice de más.
export function yearsOfExperience(today = new Date()) {
  const [year, month] = EXPERIENCE_START.split('-').map(Number)
  const months = (today.getFullYear() - year) * 12 + (today.getMonth() + 1 - month)
  return Math.floor(months / 12)
}

// Cada texto va en los dos idiomas: { es, en }. La descripción se parte en párrafos por líneas.
export const EXPERIENCE = [
  {
    date: { es: 'Julio 2025 - Actualidad', en: 'July 2025 - Present' },
    title: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' },
    company: 'Talleres Primocar S.L.',
    description: {
      es: `Desarrollo la aplicación de gestión interna del taller con Next.js, TypeScript, Prisma y MySQL: órdenes de trabajo, citas, clientes, vehículos, inventario, facturación y finanzas con informes y gráficas.
      Integré la facturación con VeriFactu de la Agencia Tributaria, la lectura de facturas de proveedores mediante OCR, WhatsApp, notificaciones push y el inicio de sesión con passkeys.
      También diseñé y desarrollé la web pública del taller con Next.js y SQLite: catálogo de coches de ocasión, panel de administración y SEO local.
      Mantengo el despliegue en un VPS con Nginx y PM2, una política de seguridad de contenido estricta con nonces y una amplia batería de pruebas automatizadas con Vitest.`,
      en: `I develop the workshop's internal management app with Next.js, TypeScript, Prisma and MySQL: work orders, appointments, customers, vehicles, inventory, invoicing and finances with reports and charts.
      I integrated invoicing with VeriFactu (the Spanish Tax Agency's e-invoicing system), supplier invoice reading via OCR, WhatsApp, push notifications and passkey sign-in.
      I also designed and built the workshop's public website with Next.js and SQLite: used-car catalog, admin panel and local SEO.
      I maintain the deployment on a VPS with Nginx and PM2, a strict nonce-based Content Security Policy and an extensive automated test suite with Vitest.`
    }
  },
  {
    date: { es: 'Marzo 2025 - Abril 2025', en: 'March 2025 - April 2025' },
    title: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' },
    company: 'Freelance',
    description: {
      es: `Desarrollé una aplicación web full stack desde cero utilizando React en el frontend y Node.js junto a MySQL en el backend.
      Implementé autenticación segura con JWT, diseñé una arquitectura escalable y desplegué la solución en un servidor VPS configurado con Nginx y PM2.
      Además, optimicé el rendimiento mediante estrategias de caché y compresión, y reforcé la seguridad con Cloudflare integrando protección DDoS y reglas WAF personalizadas.`,
      en: `I built a full stack web application from scratch using React on the frontend and Node.js with MySQL on the backend.
      I implemented secure JWT authentication, designed a scalable architecture and deployed the solution on a VPS configured with Nginx and PM2.
      I also improved performance through caching and compression strategies, and strengthened security with Cloudflare, adding DDoS protection and custom WAF rules.`
    }
  },
  {
    date: { es: 'Agosto - Noviembre 2024', en: 'August - November 2024' },
    title: { es: 'Prácticas Full Stack', en: 'Full Stack Internship' },
    company: 'Hack a Boss',
    description: {
      es: `Colaboré en un equipo ágil para desarrollar una aplicación web completa como proyecto final del bootcamp.
      Implementé funcionalidades del frontend con React y componentes reutilizables, mientras gestioné el backend con Node.js y Express.
      Diseñamos una base de datos relacional en MySQL, implementamos autenticación JWT.
      Esta experiencia consolidó mis habilidades técnicas y de trabajo en equipo en un entorno profesional simulado.
      Luego continué trabajando en el proyecto en solitario para mejorar la arquitectura y agregar nuevas funcionalidades.`,
      en: `I worked in an agile team to build a complete web application as the bootcamp's final project.
      I implemented frontend features with React and reusable components, while handling the backend with Node.js and Express.
      We designed a relational MySQL database and implemented JWT authentication.
      This experience strengthened my technical and teamwork skills in a simulated professional environment.
      Afterwards I kept working on the project on my own to improve its architecture and add new features.`
    }
  },
  {
    date: { es: 'Mayo 2024', en: 'May 2024' },
    title: { es: 'Prácticas Frontend', en: 'Frontend Internship' },
    company: 'Hack a Boss',
    description: {
      es: `Desarrollamos una web como proyecto de medio término durante el bootcamp.
      Implementamos interfaces responsivas utilizando HTML5, CSS3 y JavaScript ES6, con enfoque en principios de diseño UI/UX.
      Este proyecto me permitió afianzar conocimientos fundamentales en desarrollo frontend y mejorar mis habilidades de resolución de problemas.`,
      en: `We built a website as the bootcamp's mid-term project.
      We implemented responsive interfaces using HTML5, CSS3 and JavaScript ES6, with a focus on UI/UX design principles.
      This project helped me consolidate core frontend knowledge and improve my problem-solving skills.`
    }
  }
]
