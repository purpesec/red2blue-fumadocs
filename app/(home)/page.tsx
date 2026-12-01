import Link from 'next/link';

const SECTIONS = [
  { num: '01', title: 'Fundamentos', href: '/docs/fundamentos' },
  { num: '02', title: 'Red Team Operations', href: '/docs/red-team-operations' },
  { num: '03', title: 'Blue Team Operations', href: '/docs/blue-team-operations' },
  { num: '04', title: 'Análisis de malware', href: '/docs/analisis-de-malware' },
  { num: '05', title: 'Writeups', href: '/docs/writeups' },
  { num: '06', title: 'Laboratorios', href: '/docs/labs' },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-6 py-16 sm:py-24">
      <header className="mb-12">
        <p className="mb-3 font-mono text-xs text-fd-muted-foreground">purpesec</p>
        <h1 className="mb-3 text-3xl font-semibold tracking-tight text-fd-foreground sm:text-4xl">
          Red2Blue Learning
        </h1>
        <p className="mb-7 text-base leading-relaxed text-fd-muted-foreground">
          Guías técnicas y writeups de ciberseguridad en español, ordenados como una ruta de
          aprendizaje.
        </p>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <Link
            href="/docs"
            className="inline-flex items-center gap-1.5 rounded-md bg-fd-primary px-4 py-2 font-medium text-fd-primary-foreground transition hover:opacity-90"
          >
            Empezar a leer →
          </Link>
          <a
            href="https://purpesec.github.io/blog/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-fd-muted-foreground transition hover:text-fd-foreground"
          >
            Blog actual ↗
          </a>
        </div>
      </header>

      <nav aria-label="Secciones de la ruta" className="border-y border-fd-border">
        <ul className="divide-y divide-fd-border">
          {SECTIONS.map((s) => (
            <li key={s.num}>
              <Link
                href={s.href}
                className="group flex items-center justify-between py-3.5 text-sm transition hover:text-fd-foreground"
              >
                <span className="flex items-center gap-4">
                  <span className="font-mono text-xs text-fd-muted-foreground">{s.num}</span>
                  <span className="font-medium text-fd-foreground">{s.title}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="text-fd-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-fd-foreground"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 text-xs text-fd-muted-foreground">
        <span>CC BY 4.0</span>
        <div className="flex gap-4">
          <a
            href="https://github.com/purpesec/red2blue-learning"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-fd-foreground"
          >
            GitHub
          </a>
          <a
            href="https://www.youtube.com/@purpesec"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-fd-foreground"
          >
            YouTube
          </a>
          <a
            href="https://discord.gg/XskbCQU8qD"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-fd-foreground"
          >
            Discord
          </a>
        </div>
      </footer>
    </main>
  );
}
