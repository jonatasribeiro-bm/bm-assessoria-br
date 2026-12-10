import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import {
  SeoHeadContext,
  renderSeoHeadTags,
  type SeoHeadCollector,
} from './components/Seo';
import { getAllStaticRoutes, siteMeta } from './data/site';

export { getAllStaticRoutes, siteMeta };

export function render(url: string) {
  const collector: SeoHeadCollector = {};

  const html = renderToString(
    <StrictMode>
      <SeoHeadContext.Provider value={collector}>
        <StaticRouter location={url}>
          <AppShell />
        </StaticRouter>
      </SeoHeadContext.Provider>
    </StrictMode>
  );

  const headTags = collector.head ? renderSeoHeadTags(collector.head) : '';

  return { html, headTags };
}
