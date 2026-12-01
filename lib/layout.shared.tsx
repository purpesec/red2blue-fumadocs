import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2 font-semibold tracking-tight">
          <span className="inline-flex h-2.5 w-2.5 overflow-hidden rounded-[2px]">
            <span className="h-full w-1/2 bg-[#cf3455]" />
            <span className="h-full w-1/2 bg-[#1b6ec2]" />
          </span>
          <span>{appName}</span>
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
