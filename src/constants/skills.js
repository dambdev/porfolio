import AstroIcon from '../icons/Astro.astro'
import CloudflareIcon from '../icons/Cloudflare.astro'
import CSSIcon from '../icons/CSS.astro'
import ExpressIcon from '../icons/Express.astro'
import GitIcon from '../icons/Git.astro'
import HTMLIcon from '../icons/HTML.astro'
import JSIcon from '../icons/JS.astro'
import MySQLIcon from '../icons/MySQL.astro'
import NextJSIcon from '../icons/NextJS.astro'
import NginxIcon from '../icons/Nginx.astro'
import NodeJSIcon from '../icons/NodeJS.astro'
import ReactIcon from '../icons/React.astro'
import SQLiteIcon from '../icons/SQLite.astro'
import TailwindIcon from '../icons/Tailwind.astro'
import TypeScriptIcon from '../icons/TypeScript.astro'

// Dos filas del carrusel de "Sobre mí y habilidades": frontend arriba, backend e infraestructura abajo
export const SKILLS = [
  [
    { name: 'React', icon: ReactIcon, class: 'text-[#61dafb]' },
    { name: 'Astro', icon: AstroIcon },
    { name: 'TypeScript', icon: TypeScriptIcon },
    { name: 'JavaScript', icon: JSIcon },
    { name: 'Next.js', icon: NextJSIcon },
    { name: 'Tailwind CSS', icon: TailwindIcon },
    { name: 'HTML', icon: HTMLIcon },
    { name: 'CSS', icon: CSSIcon }
  ],
  [
    { name: 'Node.js', icon: NodeJSIcon },
    { name: 'Express', icon: ExpressIcon },
    { name: 'MySQL', icon: MySQLIcon },
    { name: 'SQLite', icon: SQLiteIcon },
    { name: 'Git', icon: GitIcon },
    { name: 'Nginx', icon: NginxIcon },
    { name: 'Cloudflare', icon: CloudflareIcon }
  ]
]
