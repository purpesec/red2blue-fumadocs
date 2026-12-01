import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2.5">
          <span className="r2b-corner-mark" aria-hidden="true">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="4 16 10 10 4 4" stroke="var(--r2b-red)" />
              <polyline points="20 8 14 14 20 20" stroke="var(--r2b-blue)" />
              <line x1="9.5" y1="19" x2="14.5" y2="5" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-mono text-[13px] font-extrabold tracking-[0.07em] uppercase text-fd-foreground">
              RED2BLUE <em className="not-italic font-semibold text-fd-primary">LAB</em>
            </span>
            <span className="mt-0.5 font-mono text-[9.5px] tracking-[0.12em] uppercase text-fd-muted-foreground">
              PURPE · LEARNING
            </span>
          </span>
        </span>
      ),
    },
    links: [
      {
        text: 'Ruta de estudio',
        url: '/docs',
        active: 'nested-url',
      },
      {
        text: 'Writeups',
        url: '/docs/writeups',
        active: 'nested-url',
      },
      {
        text: 'Laboratorios',
        url: '/docs/labs',
        active: 'nested-url',
      },
      {
        text: 'Blog actual',
        url: 'https://purpesec.github.io/blog/',
        external: true,
      },
    ],
    githubUrl: 'https://github.com/purpesec/red2blue-learning',
  };
}
