import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';

export default defineConfig({
  integrations: [
    // mermaid 코드 블록을 Starlight의 코드 표시 기능보다 먼저 처리해야 순서도로 바뀐다
    mermaid(),
    starlight({
      title: '저축은행 업무 위키',
      locales: { root: { label: '한국어', lang: 'ko' } },
      sidebar: [
        { label: '시작하기', items: [{ autogenerate: { directory: 'start' } }] },
        { label: '여신', items: [{ autogenerate: { directory: 'loan' } }] },
        { label: '채권 관리', items: [{ autogenerate: { directory: 'collection' } }] },
        { label: '수신', items: [{ autogenerate: { directory: 'deposit' } }] },
        { label: '공통 업무', items: [{ autogenerate: { directory: 'operation' } }] },
        { label: '법과 규제', items: [{ autogenerate: { directory: 'regulation' } }] },
        { label: '용어 사전', items: [{ autogenerate: { directory: 'terms' } }] },
      ],
    }),
  ],
});
