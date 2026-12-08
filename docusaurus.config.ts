import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// Social links are icon-only, so they are inlined as raw HTML navbar items.
// Paths are the official marks from simple-icons (CC0); the icons take their
// colour from the link via currentColor, so they follow the theme.
const GITHUB_ICON =
  '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>';

// The LinkedIn mark is a solid rounded square, so it reads heavier than the
// GitHub silhouette at the same box size; 18px against GitHub's 20px balances
// the two optically.
const LINKEDIN_ICON =
  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>';


const config: Config = {
  title: 'Chen Yang',
  tagline: 'Technical writer',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://cheny0.github.io',
  baseUrl: '/writing-portfolio/',

  organizationName: 'cheny0',
  projectName: 'writing-portfolio',

  onBrokenLinks: 'throw',

  // Inter for body and headings, JetBrains Mono for code.
  // preconnect first so the font files aren't blocked behind the CSS request.
  stylesheets: [
    {href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap', rel: 'stylesheet'},
  ],
  headTags: [
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous'}},
  ],

  // `.md` files are parsed as CommonMark, `.mdx` as MDX. This lets you drop a
  // plain Markdown draft into `docs/` without escaping `<placeholders>` or `{braces}`.
  markdown: {
    format: 'detect',
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/cheny0/writing-portfolio/tree/main/',
          // The sidebar indexes samples by product; tags index them by content
          // type, at /docs/tags/type/* and /docs/tags/product/*. A tag that isn't
          // declared in docs/tags.yml fails the build rather than quietly
          // creating a one-item category.
          onInlineTags: 'throw',
          // `sample` is the provenance note on each imported document. It is
          // rendered by src/theme/Admonition/Types.tsx, deliberately unlike the
          // articles' own callouts.
          admonitions: {keywords: ['sample'], extendDefaults: true},
        },
        blog: {
          showReadingTime: false,
          // The index already lists every post, so repeating them in a
          // "Recent posts" column on each article just narrows the reading
          // column. 0 drops the sidebar; articles keep the on-page contents list.
          blogSidebarCount: 0,
          // The index lists titles and summaries, never an inlined post body,
          // so the truncate marker has nothing to shorten. Without this the
          // build warns about every post that lacks one.
          onUntruncatedBlogPosts: 'ignore',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Chen Yang',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'samplesSidebar',
          position: 'left',
          label: 'Writing samples',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {to: '/about', label: 'About', position: 'left'},
        {
          type: 'html',
          position: 'right',
          value: `<a class="navbar__social-link" href="https://github.com/cheny0" target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" title="GitHub">${GITHUB_ICON}<span class="navbar__social-label">GitHub</span></a>`,
        },
        {
          type: 'html',
          position: 'right',
          value: `<a class="navbar__social-link" href="https://www.linkedin.com/in/cyang11/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" title="LinkedIn">${LINKEDIN_ICON}<span class="navbar__social-label">LinkedIn</span></a>`,
        },
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'cpp', 'c', 'cmake', 'json', 'yaml', 'toml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
