'use client';
import SearchDialog from '@/components/search';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { type ReactNode } from 'react';

const esTranslations = {
  search: 'Buscar',
  searchNoResult: 'Sin resultados',
  toc: 'En esta página',
  tocNoHeadings: 'Sin secciones',
  lastUpdate: 'Última actualización',
  chooseLanguage: 'Idioma',
  nextPage: 'Siguiente',
  previousPage: 'Anterior',
  chooseTheme: 'Tema',
  editOnGithub: 'Editar en GitHub',
};

export function Provider({ children }: { children: ReactNode }) {
  return (
    <RootProvider
      search={{ SearchDialog }}
      i18n={{
        locale: 'es',
        translations: esTranslations,
      }}
    >
      {children}
    </RootProvider>
  );
}
