// Saludo para quien abre las herramientas de desarrollador
const COPY = {
  es: {
    hi: '¡Hola! 👋 Si estás mirando la consola, seguro que nos entendemos.',
    talk: '¿Hablamos? dambdev@icloud.com · https://damb.dev/#contacto',
    tip: 'Truco: pulsa ⌘K (o Ctrl K) para moverte por la web con el teclado.'
  },
  en: {
    hi: "Hi! 👋 If you're reading the console, I think we'll get along.",
    talk: "Let's talk: dambdev@icloud.com · https://damb.dev/en/#contacto",
    tip: 'Tip: press ⌘K (or Ctrl K) to get around the site with your keyboard.'
  }
}

export function greetInConsole() {
  const copy = COPY[document.documentElement.lang] ?? COPY.es

  console.log(
    `%c dambdev %c\n\n${copy.hi}\n${copy.talk}\n\n%c${copy.tip}`,
    'font: 700 22px/1.6 ui-monospace, Menlo, monospace; color: #0b0b2a; background: linear-gradient(90deg, #fde047, #fb923c, #f472b6); border-radius: 8px; padding: 4px 14px',
    'font: 14px/1.6 system-ui, sans-serif',
    'font: 12px/1.6 system-ui, sans-serif; color: #8b8bb5'
  )
}
