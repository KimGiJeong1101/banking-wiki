import { defineConfig, fontProviders } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';
import { topics } from './src/data/topics.mjs';

export default defineConfig({
  // 검색엔진이 읽는 사이트 지도(sitemap)와 글의 대표 주소를 만들 때 쓴다
  site: 'https://banking-wiki.easy-finance.workers.dev',
  // 빌드할 때 글꼴을 받아 사이트에 함께 넣는다. 처음 받을 때는 인터넷이 필요하다
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Sans KR',
      cssVariable: '--font-plex',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['korean', 'latin'],
      fallbacks: ['Malgun Gothic', 'Apple SD Gothic Neo', 'sans-serif'],
    },
  ],
  integrations: [
    // mermaid 코드 블록을 Starlight의 코드 표시 기능보다 먼저 처리해야 순서도로 바뀐다
    mermaid(),
    starlight({
      title: '저축은행 업무 위키',
      // 흐름도를 그리는 코드가 검색 결과에 나오지 않게 뺀다
      pagefind: { index: { excludeSelectors: ['pre.mermaid'] } },
      customCss: ['./src/styles/theme.css'],
      components: {
        Head: './src/components/Head.astro',
        PageTitle: './src/components/PageTitle.astro',
        SiteTitle: './src/components/SiteTitle.astro',
      },
      locales: { root: { label: '한국어', lang: 'ko' } },
      sidebar: [
        { label: '시작하기', items: [{ autogenerate: { directory: 'start' } }] },
        { label: '여신', items: [{ autogenerate: { directory: 'loan' } }] },
        { label: '채권 관리', items: [{ autogenerate: { directory: 'collection' } }] },
        { label: '수신', items: [{ autogenerate: { directory: 'deposit' } }] },
        { label: '공통 업무', items: [{ autogenerate: { directory: 'operation' } }] },
        { label: '법과 규제', items: [{ autogenerate: { directory: 'regulation' } }] },
        {
          label: '용어 사전',
          items: [
            'terms',
            // 접어 두어도 지금 읽는 글이 있는 주제는 Starlight가 펼쳐 준다
            ...topics.map(({ label, terms }) => ({
              label,
              collapsed: true,
              items: terms.map((slug) => `terms/${slug}`),
            })),
          ],
        },
      ],
    }),
  ],
});
