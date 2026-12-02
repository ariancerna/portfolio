import {
  siDocker, siElectron, siExpress, siFastapi, siGit, siGithub, siJavascript, siJsonwebtokens,
  siJunit5, siLinux, siMysql, siNextdotjs, siNginx, siNodedotjs, siOpenjdk, siPostgresql,
  siPrisma, siPwa, siPython, siRailway, siReact, siReacthookform, siReactquery, siReactrouter,
  siSpringboot, siSpringsecurity, siSqlalchemy, siSupabase, siSwagger, siTailwindcss,
  siThreedotjs, siTypescript, siVercel, siVite, siVitest, siZod, siAngular, siFlyway, siRender, siScikitlearn,
} from 'simple-icons'

// Azure and AWS logos are not in Simple Icons, so both use a plain cloud.
const cloud = { hex: '8a8a8a', path: 'M6.5 19a4.5 4.5 0 0 1-.42-8.98A6 6 0 0 1 17.6 8.02 5 5 0 0 1 17.5 19z' }

const t = (name, icon) => ({ name, icon })

export const marqueeTech = [
  t('React', siReact), t('Next.js', siNextdotjs), t('TypeScript', siTypescript), t('Java', siOpenjdk),
  t('Spring Boot', siSpringboot), t('Python', siPython), t('FastAPI', siFastapi), t('Node.js', siNodedotjs),
  t('PostgreSQL', siPostgresql), t('Supabase', siSupabase), t('Docker', siDocker), t('Tailwind CSS', siTailwindcss),
  t('Three.js', siThreedotjs), t('Vercel', siVercel),
]

export const stackGroups = [
  {
    id: 'frontend',
    items: [
      t('React', siReact), t('Next.js', siNextdotjs), t('TypeScript', siTypescript), t('JavaScript', siJavascript),
      t('Angular', siAngular), t('Tailwind CSS', siTailwindcss), t('Vite', siVite), t('React Router', siReactrouter), t('TanStack Query', siReactquery),
      t('React Hook Form', siReacthookform), t('Zod', siZod), t('Three.js', siThreedotjs), t('PWA', siPwa),
    ],
  },
  {
    id: 'backend',
    items: [
      t('Java', siOpenjdk), t('Spring Boot', siSpringboot), t('Spring Security', siSpringsecurity), t('Python', siPython),
      t('FastAPI', siFastapi), t('SQLAlchemy', siSqlalchemy), t('Node.js', siNodedotjs), t('Express', siExpress),
      t('PostgreSQL', siPostgresql), t('MySQL', siMysql), t('Prisma', siPrisma), t('Supabase', siSupabase),
      t('Flyway', siFlyway), t('JWT', siJsonwebtokens), t('Swagger', siSwagger), t('scikit-learn', siScikitlearn),
    ],
  },
  {
    id: 'tools',
    items: [
      t('Docker', siDocker), t('nginx', siNginx), t('Azure', cloud), t('AWS', cloud),
      t('Vercel', siVercel), t('Render', siRender), t('Railway', siRailway),
      t('Git', siGit), t('GitHub', siGithub), t('JUnit 5', siJunit5), t('Vitest', siVitest),
      t('Electron', siElectron), t('Linux', siLinux),
    ],
  },
]
