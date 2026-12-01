import ceipOutesImg from '../assets/projects/ceipoutes.webp'
import clockYouImg from '../assets/projects/clockyou.webp'
import talleresPrimocarImg from '../assets/projects/talleresprimocar.webp'
import ticTacToeImg from '../assets/projects/tictactoe.webp'
import timelineImg from '../assets/projects/timeline.webp'

import CSSIcon from '../icons/CSS.astro'
import HTMLIcon from '../icons/HTML.astro'
import JSIcon from '../icons/JS.astro'
import MySQLIcon from '../icons/MySQL.astro'
import NextJSIcon from '../icons/NextJS.astro'
import NodeJSIcon from '../icons/NodeJS.astro'
import ReactIcon from '../icons/React.astro'
import SQLiteIcon from '../icons/SQLite.astro'
import TailwindIcon from '../icons/Tailwind.astro'
import TypeScriptIcon from '../icons/TypeScript.astro'

import ManagementAppArt from '../components/ManagementAppArt.astro'

const SITES_URLS = {
  ceipOutes: 'https://comedor.ceipoutes.org',
  clockYou: 'https://clockyou.damb.dev',
  talleresPrimocar: 'https://talleresprimocar.es',
  ticTacToe: 'https://tictactoe.damb.dev',
  timeline: 'https://linea-temporal.netlify.app'
}

const GITHUB_URLS = {
  clockYou: 'https://github.com/dambdev/clock-you',
  timeline: 'https://github.com/dambdev/timeline'
}

export const PROJECTS = [
  {
    title: 'Talleres Primocar',
    description: {
      es: 'Web de un taller multimarca de Arteixo con catálogo de coches de ocasión, páginas de servicios pensadas para el SEO local, formulario de contacto y un panel de administración para gestionar vehículos e imágenes.',
      en: 'Website for a multi-brand car workshop in Arteixo with a used-car catalog, service pages built for local SEO, a contact form and an admin panel to manage vehicles and images.'
    },
    link: SITES_URLS.talleresPrimocar,
    image: talleresPrimocarImg,
    tags: [
      { icon: NextJSIcon, name: 'Next.js' },
      { icon: ReactIcon, name: 'React' },
      { icon: NodeJSIcon, name: 'Node.js' },
      { icon: SQLiteIcon, name: 'SQLite' },
      { icon: TailwindIcon, name: 'Tailwind CSS' }
    ]
  },
  {
    // App privada con datos reales de clientes: se muestra con una ilustración, sin capturas
    title: { es: 'App de gestión Primocar', en: 'Primocar management app' },
    description: {
      es: 'Aplicación interna con la que el taller lleva su día a día: órdenes de trabajo con fotos, citas con recordatorios por WhatsApp, facturación conforme a VeriFactu, lectura de facturas de proveedores con OCR, inventario, finanzas y acceso con passkeys.',
      en: 'In-house app the workshop runs its day-to-day on: work orders with photos, appointments with WhatsApp reminders, VeriFactu-compliant invoicing, OCR for supplier invoices, inventory, finances and passkey sign-in.'
    },
    art: ManagementAppArt,
    private: true,
    tags: [
      { icon: NextJSIcon, name: 'Next.js' },
      { icon: ReactIcon, name: 'React' },
      { icon: TypeScriptIcon, name: 'TypeScript' },
      { icon: MySQLIcon, name: 'MySQL' },
      { icon: TailwindIcon, name: 'Tailwind CSS' }
    ]
  },
  {
    title: 'CEIP de Outes',
    description: {
      es: 'Un proyecto diseñado para que las familias puedan registrar la asistencia de sus hijos al comedor y a las actividades extraescolares, mientras el colegio gestiona y hace seguimiento de todo de forma digital y eficiente.',
      en: "A platform that lets families register their children's attendance at the school canteen and extracurricular activities, while the school manages and tracks everything digitally and efficiently."
    },
    link: SITES_URLS.ceipOutes,
    image: ceipOutesImg,
    tags: [
      { icon: NodeJSIcon, name: 'Node.js' },
      { icon: MySQLIcon, name: 'MySQL' },
      { icon: JSIcon, name: 'JavaScript' },
      { icon: ReactIcon, name: 'React' },
      { icon: TailwindIcon, name: 'Tailwind CSS' }
    ]
  },
  {
    title: 'ClockYou',
    description: {
      es: 'Aplicación para búsqueda y contratación de servicios personalizados. Permite a las empresas gestionar su personal de manera centralizada y ofrece una solución digital de recursos humanos.',
      en: 'App for finding and hiring personalised services. It lets companies manage their staff centrally and provides a digital human-resources solution.'
    },
    link: SITES_URLS.clockYou,
    github: GITHUB_URLS.clockYou,
    image: clockYouImg,
    tags: [
      { icon: NodeJSIcon, name: 'Node.js' },
      { icon: MySQLIcon, name: 'MySQL' },
      { icon: JSIcon, name: 'JavaScript' },
      { icon: ReactIcon, name: 'React' },
      { icon: TailwindIcon, name: 'Tailwind CSS' }
    ]
  },
  {
    title: 'Tic Tac Toe',
    description: {
      es: 'Versión moderna del clásico juego tres en raya donde podrás enfrentarte a una IA que responde a tus movimientos. Incluye interfaz minimalista y animaciones fluidas para una experiencia de juego agradable.',
      en: 'A modern take on the classic tic-tac-toe game where you play against an AI that responds to your moves. It features a minimalist interface and smooth animations for an enjoyable experience.'
    },
    link: SITES_URLS.ticTacToe,
    image: ticTacToeImg,
    tags: [{ icon: ReactIcon, name: 'React' }, { icon: JSIcon, name: 'JavaScript' }, { icon: TailwindIcon, name: 'Tailwind CSS' }]
  },
  {
    title: 'Timeline',
    description: {
      es: 'Herramienta interactiva que convierte datos estructurados en formato JSON sobre el juego Zelda en una elegante línea temporal visual con la opción de añadir nuevos eventos.',
      en: 'Interactive tool that turns structured JSON data about the Zelda games into an elegant visual timeline, with the option to add new events.'
    },
    link: SITES_URLS.timeline,
    github: GITHUB_URLS.timeline,
    image: timelineImg,
    tags: [{ icon: HTMLIcon, name: 'HTML' }, { icon: CSSIcon, name: 'CSS' }, { icon: JSIcon, name: 'JavaScript' }]
  }
]
