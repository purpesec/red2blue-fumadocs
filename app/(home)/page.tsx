import Link from 'next/link';
import { basePath } from '@/lib/shared';

const MODULES = [
  {
    code: '01',
    title: 'Fundamentos',
    dotStyle: { backgroundColor: 'var(--r2b-green)' },
    tag: 'BASE',
    desc: 'Redes TCP/IP, modelo OSI, subnetting y dominio completo de Linux desde cero.',
    href: '/docs/fundamentos',
    meta: '2 guías · 79 min',
  },
  {
    code: '02',
    title: 'Red Team Operations',
    dotStyle: { backgroundColor: 'var(--r2b-red)' },
    tag: 'OFENSIVO',
    desc: 'Reconocimiento, enumeración local y escalada de privilegios en Linux y Windows.',
    href: '/docs/red-team-operations',
    meta: '1 guía · 18 min',
  },
  {
    code: '03',
    title: 'Blue Team Operations',
    dotStyle: { backgroundColor: 'var(--r2b-blue)' },
    tag: 'DEFENSIVO',
    desc: 'Monitorización, despliegue SIEM/XDR con Wazuh, agentes y detección de amenazas.',
    href: '/docs/blue-team-operations',
    meta: '1 guía · 41 min',
  },
  {
    code: '04',
    title: 'Análisis de malware',
    dotStyle: { backgroundColor: 'var(--r2b-amber)' },
    tag: 'REVERSING',
    desc: 'Análisis estático y dinámico, laboratorio aislado FLARE-VM y Windows Internals.',
    href: '/docs/analisis-de-malware',
    meta: '3 guías · 37 min',
  },
  {
    code: '05',
    title: 'Writeups prácticos',
    dotStyle: { backgroundColor: 'var(--r2b-red)' },
    tag: 'PRÁCTICA',
    desc: 'Resoluciones paso a paso de Hack The Box, PortSwigger y TryHackMe.',
    href: '/docs/writeups',
    meta: '4 writeups · 31 min',
  },
  {
    code: '06',
    title: 'Laboratorios y binarios',
    dotStyle: { backgroundColor: 'var(--r2b-blue)' },
    tag: 'LABS',
    desc: 'Salas externas vinculadas al temario y artefactos propios (demo_x86.exe) en VM aislada.',
    href: '/docs/labs',
    meta: 'Salas + PE32 x86',
  },
];

const QUICK_INDEX = [
  { code: 'W-04', area: 'WRITEUP', dot: 'var(--r2b-red)', title: 'Anonymous | TryHackMe', time: '10 min', href: '/docs/writeups/anonymous-tryhackme' },
  { code: 'W-03', area: 'WRITEUP', dot: 'var(--r2b-red)', title: 'Unprotected admin functionality | PortSwigger', time: '6 min', href: '/docs/writeups/unprotected-admin-functionality-portswigger' },
  { code: 'M-03', area: 'RED TEAM', dot: 'var(--r2b-red)', title: 'Enumeración local para escalada de privilegios en Linux y Windows', time: '18 min', href: '/docs/red-team-operations/enumeracion-local-escalada-privilegios' },
  { code: 'M-04', area: 'BLUE TEAM', dot: 'var(--r2b-blue)', title: 'Introducción a Wazuh', time: '41 min', href: '/docs/blue-team-operations/introduccion-wazuh' },
  { code: 'M-07', area: 'MALWARE', dot: 'var(--r2b-amber)', title: 'Windows Internals para análisis de malware', time: '13 min', href: '/docs/analisis-de-malware/windows-internals-analisis-malware' },
  { code: 'M-01', area: 'BASE', dot: 'var(--r2b-green)', title: 'Fundamentos de Redes para Ciberseguridad', time: '27 min', href: '/docs/fundamentos/fundamentos-de-redes' },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-5 py-10 sm:px-8">
      {/* Hero Blueprint-Editorial con cuadrícula isométrica sutil (30°) */}
      <section className="r2b-iso-surface rounded-[4px] border border-fd-border">
        <div className="grid grid-cols-1 gap-8 p-6 sm:p-9 lg:grid-cols-[1.35fr_0.95fr] lg:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-fd-muted-foreground">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--r2b-green)' }} />
              <span>MANUAL TÉCNICO // CIBERSEGURIDAD EN ESPAÑOL</span>
            </div>

            <h1 className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-fd-foreground sm:text-[40px] sm:leading-[1.12]">
              De fundamentos a{' '}
              <span style={{ color: 'var(--r2b-red)' }}>Red Team</span>,{' '}
              <span style={{ color: 'var(--r2b-blue)' }}>Blue Team</span> y Malware.
            </h1>

            <p className="mb-7 max-w-xl text-[15px] leading-relaxed text-fd-muted-foreground">
              Guías extensas y writeups paso a paso de <strong className="font-semibold text-fd-foreground">Purpe</strong>, organizados como una ruta progresiva de aprendizaje con laboratorios verificados.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/docs"
                className="inline-flex h-9 items-center gap-2 rounded-[3px] bg-fd-primary px-4 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-fd-primary-foreground transition hover:opacity-90"
              >
                <span>Empezar la ruta</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/docs/labs"
                className="inline-flex h-9 items-center gap-2 rounded-[3px] border border-fd-border bg-fd-background px-4 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-fd-foreground transition hover:bg-fd-accent"
              >
                Laboratorios
              </Link>
              <a
                href="https://purpesec.github.io/blog/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-[3px] border border-fd-border bg-fd-background px-3.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-fd-muted-foreground transition hover:text-fd-foreground"
              >
                <span>Blog actual</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Tarjeta Inspector estilo Blueprint con esquema de la ruta */}
          <div className="rounded-[3px] border border-fd-border bg-fd-background/95">
            <div className="flex items-center justify-between border-b border-fd-border px-4 py-2.5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-fd-foreground">
                ARQUITECTURA DE LA RUTA
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-fd-muted-foreground">
                RED ↔ BLUE
              </span>
            </div>

            <div className="border-b border-fd-border px-4 py-3">
              <svg
                viewBox="0 0 300 96"
                className="h-24 w-full"
                fill="none"
                role="img"
                aria-label="Esquema de progresión Red2Blue Learning"
              >
                <rect x="4" y="28" width="76" height="40" rx="2" stroke="var(--r2b-green)" strokeWidth="1.4" fill="var(--color-fd-card)" />
                <text x="42" y="45" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700" fontFamily="monospace">01 BASE</text>
                <text x="42" y="58" textAnchor="middle" fill="var(--color-fd-muted-foreground)" fontSize="8" fontFamily="monospace">REDES · LINUX</text>

                <line x1="80" y1="48" x2="106" y2="48" stroke="var(--color-fd-muted-foreground)" strokeWidth="1.4" strokeDasharray="3 2" />
                <polyline points="101,44 106,48 101,52" stroke="var(--color-fd-muted-foreground)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

                <rect x="108" y="6" width="84" height="24" rx="2" stroke="var(--r2b-red)" strokeWidth="1.4" fill="var(--color-fd-card)" />
                <text x="150" y="21" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="700" fontFamily="monospace">RED TEAM</text>

                <rect x="108" y="36" width="84" height="24" rx="2" stroke="var(--r2b-blue)" strokeWidth="1.4" fill="var(--color-fd-card)" />
                <text x="150" y="51" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="700" fontFamily="monospace">BLUE TEAM</text>

                <rect x="108" y="66" width="84" height="24" rx="2" stroke="var(--r2b-amber)" strokeWidth="1.4" fill="var(--color-fd-card)" />
                <text x="150" y="81" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="700" fontFamily="monospace">MALWARE</text>

                <line x1="192" y1="48" x2="216" y2="48" stroke="var(--color-fd-muted-foreground)" strokeWidth="1.4" strokeDasharray="3 2" />
                <polyline points="211,44 216,48 211,52" stroke="var(--color-fd-muted-foreground)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

                <rect x="218" y="28" width="78" height="40" rx="2" stroke="var(--color-fd-primary)" strokeWidth="1.4" fill="var(--color-fd-card)" />
                <text x="257" y="45" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700" fontFamily="monospace">WRITEUPS</text>
                <text x="257" y="58" textAnchor="middle" fill="var(--color-fd-muted-foreground)" fontSize="8" fontFamily="monospace">&amp; LABS</text>
              </svg>
            </div>

            <div className="grid grid-cols-3 divide-x divide-fd-border text-center">
              <div className="px-3 py-2.5">
                <div className="font-mono text-base font-bold text-fd-foreground">11</div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-fd-muted-foreground">Artículos</div>
              </div>
              <div className="px-3 py-2.5">
                <div className="font-mono text-base font-bold text-fd-foreground">206m</div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-fd-muted-foreground">Lectura</div>
              </div>
              <div className="px-3 py-2.5">
                <div className="font-mono text-base font-bold text-fd-foreground">CC BY</div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-fd-muted-foreground">4.0 Libre</div>
              </div>
            </div>
          </div>
        </div>

        {/* Franja inferior con tu banner ilustrado */}
        <div className="border-t border-fd-border bg-fd-background/80 p-3">
          <img
            src={`${basePath}/banner.svg`}
            alt="Portada ilustrada Red2Blue Learning"
            className="h-28 w-full rounded-[3px] border border-fd-border object-cover sm:h-36"
          />
        </div>
      </section>

      {/* Rejilla de los 6 módulos */}
      <section>
        <div className="mb-4 flex items-center justify-between border-b border-fd-border pb-2.5">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-fd-foreground">
            01 // MÓDULOS DE APRENDIZAJE
          </h2>
          <Link
            href="/docs"
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-fd-primary hover:underline"
          >
            Ver índice completo →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m) => (
            <Link
              key={m.code}
              href={m.href}
              className="group flex flex-col justify-between rounded-[3px] border border-fd-border bg-fd-card p-5 transition hover:border-fd-primary/60 hover:bg-fd-accent/40"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.07em] text-fd-muted-foreground">
                    <span className="h-2 w-2 rounded-full" style={m.dotStyle} />
                    <span>
                      {m.code} · {m.tag}
                    </span>
                  </span>
                  <span className="font-mono text-[10.5px] text-fd-muted-foreground">{m.meta}</span>
                </div>
                <h3 className="mb-1.5 font-[family-name:var(--font-display)] text-base font-bold text-fd-foreground group-hover:text-fd-primary">
                  {m.title}
                </h3>
                <p className="text-sm leading-relaxed text-fd-muted-foreground">{m.desc}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-fd-border/70 pt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-fd-muted-foreground group-hover:text-fd-primary">
                <span>Abrir módulo</span>
                <span aria-hidden="true">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Tabla técnica de acceso rápido (herencia Blueprint limpia) */}
      <section className="rounded-[3px] border border-fd-border bg-fd-card">
        <div className="flex items-center justify-between border-b border-fd-border px-4 py-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-fd-foreground">
            02 // ACCESO RÁPIDO A GUÍAS Y WRITEUPS
          </h2>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fd-muted-foreground">
            DESTACADOS
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-fd-border bg-fd-muted font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-fd-muted-foreground">
                <th className="px-4 py-2.5">ID</th>
                <th className="px-4 py-2.5">Área</th>
                <th className="px-4 py-2.5">Artículo</th>
                <th className="px-4 py-2.5 text-right">Lectura</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-fd-border/70">
              {QUICK_INDEX.map((item) => (
                <tr key={item.code} className="transition hover:bg-fd-muted/60">
                  <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs text-fd-muted-foreground">
                    {item.code}
                  </td>
                  <td className="whitespace-nowrap px-4 py-2.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-fd-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.dot }} />
                      {item.area}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 font-medium text-fd-foreground">
                    <Link href={item.href} className="hover:text-fd-primary hover:underline">
                      {item.title}
                    </Link>
                  </td>
                  <td className="whitespace-nowrap px-4 py-2.5 text-right font-mono text-xs text-fd-muted-foreground">
                    {item.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Footer limpio */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-fd-border pt-6 font-mono text-[11.5px] text-fd-muted-foreground">
        <span>PURPE · RED2BLUE LEARNING — CC BY 4.0</span>
        <div className="flex flex-wrap gap-4 uppercase tracking-[0.06em]">
          <a href="https://github.com/purpesec/red2blue-learning" target="_blank" rel="noopener noreferrer" className="hover:text-fd-foreground">
            GitHub ↗
          </a>
          <a href="https://purpesec.github.io/blog/" target="_blank" rel="noopener noreferrer" className="hover:text-fd-foreground">
            Blog ↗
          </a>
          <a href="https://www.youtube.com/@purpesec" target="_blank" rel="noopener noreferrer" className="hover:text-fd-foreground">
            YouTube ↗
          </a>
          <a href="https://discord.gg/XskbCQU8qD" target="_blank" rel="noopener noreferrer" className="hover:text-fd-foreground">
            Discord ↗
          </a>
        </div>
      </footer>
    </main>
  );
}
