import Link from 'next/link';
import { basePath } from '@/lib/shared';

const MODULES = [
  {
    code: '01',
    title: 'Fundamentos',
    accent: 'bg-emerald-500',
    desc: 'Redes TCP/IP, modelo OSI, subnetting y dominio completo de Linux desde cero.',
    href: '/docs/fundamentos',
    count: '2 guías · 79 min',
  },
  {
    code: '02',
    title: 'Red Team Operations',
    accent: 'bg-[#cf3455]',
    desc: 'Reconocimiento, enumeración local y escalada de privilegios en Linux y Windows.',
    href: '/docs/red-team-operations',
    count: '1 guía · 18 min',
  },
  {
    code: '03',
    title: 'Blue Team Operations',
    accent: 'bg-[#1b6ec2]',
    desc: 'Monitorización, despliegue SIEM/XDR con Wazuh, agentes y detección de amenazas.',
    href: '/docs/blue-team-operations',
    count: '1 guía · 41 min',
  },
  {
    code: '04',
    title: 'Análisis de malware',
    accent: 'bg-amber-500',
    desc: 'Análisis estático y dinámico, laboratorio aislado FLARE-VM y Windows Internals.',
    href: '/docs/analisis-de-malware',
    count: '3 guías · 37 min',
  },
  {
    code: '05',
    title: 'Writeups prácticos',
    accent: 'bg-[#cf3455]',
    desc: 'Resoluciones paso a paso de Hack The Box, PortSwigger y TryHackMe.',
    href: '/docs/writeups',
    count: '4 writeups · 31 min',
  },
  {
    code: '06',
    title: 'Laboratorios y binarios',
    accent: 'bg-[#1b6ec2]',
    desc: 'Salas externas vinculadas al temario y artefactos propios (demo_x86.exe) en VM aislada.',
    href: '/docs/labs',
    count: 'Salas + PE32 x86',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-6 py-12">
      {/* Hero */}
      <section className="overflow-hidden rounded-lg border border-fd-border bg-fd-card">
        <img
          src={`${basePath}/banner.svg`}
          alt="Portada ilustrada Red2Blue Learning"
          className="h-44 w-full border-b border-fd-border object-cover sm:h-56"
        />
        <div className="p-6 sm:p-8">
          <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-fd-muted-foreground">
            PURPE // MANUAL DE CIBERSEGURIDAD EN ESPAÑOL
          </div>
          <h1 className="mb-3 text-3xl font-bold tracking-tight text-fd-foreground sm:text-4xl">
            Red2Blue Learning
          </h1>
          <p className="mb-6 max-w-2xl text-base leading-relaxed text-fd-muted-foreground">
            Ruta estructurada de aprendizaje desde fundamentos de redes y Linux hasta operaciones{' '}
            <span className="font-medium text-fd-foreground">Red Team</span>,{' '}
            <span className="font-medium text-fd-foreground">Blue Team</span>,{' '}
            <span className="font-medium text-fd-foreground">análisis de malware</span> y writeups
            prácticos.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-md bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground transition hover:opacity-90"
            >
              Empezar la ruta →
            </Link>
            <Link
              href="/docs/labs"
              className="inline-flex items-center gap-2 rounded-md border border-fd-border bg-fd-background px-4 py-2.5 text-sm font-medium text-fd-foreground transition hover:bg-fd-accent"
            >
              Explorar laboratorios
            </Link>
            <a
              href="https://purpesec.github.io/blog/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-fd-border px-4 py-2.5 text-sm font-medium text-fd-muted-foreground transition hover:bg-fd-accent hover:text-fd-foreground"
            >
              Blog actual ↗
            </a>
          </div>
        </div>
      </section>

      {/* Módulos del temario */}
      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-fd-muted-foreground">
            RUTA DE ESTUDIO · 6 MÓDULOS · 11 ARTÍCULOS
          </h2>
          <Link href="/docs" className="text-xs font-medium text-fd-muted-foreground hover:text-fd-foreground">
            Ver temario completo →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m) => (
            <Link
              key={m.code}
              href={m.href}
              className="group flex flex-col justify-between rounded-lg border border-fd-border bg-fd-card p-5 transition hover:border-fd-foreground/30 hover:bg-fd-accent/40"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-fd-muted-foreground">
                    <span className={`h-2 w-2 rounded-full ${m.accent}`} />
                    MÓDULO {m.code}
                  </span>
                  <span className="font-mono text-[11px] text-fd-muted-foreground">{m.count}</span>
                </div>
                <h3 className="mb-1.5 text-base font-semibold text-fd-foreground group-hover:underline">
                  {m.title}
                </h3>
                <p className="text-sm leading-relaxed text-fd-muted-foreground">{m.desc}</p>
              </div>
              <div className="mt-4 font-mono text-xs font-medium text-fd-muted-foreground group-hover:text-fd-foreground">
                Abrir módulo →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer ligero */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-fd-border pt-6 text-xs text-fd-muted-foreground">
        <span>Red2Blue Learning · Licencia CC BY 4.0 · Prototipo de prueba en Fumadocs</span>
        <div className="flex gap-4 font-mono">
          <a href="https://github.com/purpesec/red2blue-learning" target="_blank" rel="noopener noreferrer" className="hover:text-fd-foreground">
            GitHub
          </a>
          <a href="https://www.youtube.com/@purpesec" target="_blank" rel="noopener noreferrer" className="hover:text-fd-foreground">
            YouTube
          </a>
          <a href="https://discord.gg/XskbCQU8qD" target="_blank" rel="noopener noreferrer" className="hover:text-fd-foreground">
            Discord
          </a>
        </div>
      </footer>
    </main>
  );
}
