import {
  siBackbonedotjs,
  siClerk,
  siCypress,
  siDocker,
  siElectron,
  siGin,
  siGithub,
  siGithubactions,
  siGitlab,
  siGo,
  siGooglecloud,
  siHelm,
  siJsonwebtokens,
  siKubernetes,
  siMinio,
  siNestjs,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siNuxt,
  siOry,
  siPostgresql,
  siPusher,
  siPwa,
  siReact,
  siReactquery,
  siRedis,
  siStorybook,
  siTailwindcss,
  siTurborepo,
  siTypeorm,
  siTypescript,
  siVitest,
} from "simple-icons";

/** An icon on a 24x24 grid: brand icons are filled, drawn ones are stroked. */
export type TechIcon = { path: string; color?: string; stroke?: boolean };

const brand = (i: { path: string; hex: string }): TechIcon => ({ path: i.path, color: `#${i.hex}` });

/**
 * Brand marks come from Simple Icons (CC0). Tools without an official mark get a plain
 * drawn symbol instead. A tool that is in neither list is not shown as a tag.
 */
export const techIcons: Record<string, TechIcon> = {
  React: brand(siReact),
  "Next.js": brand(siNextdotjs),
  TypeScript: brand(siTypescript),
  Nuxt: brand(siNuxt),
  "Tailwind CSS": brand(siTailwindcss),
  "React Query": brand(siReactquery),
  Storybook: brand(siStorybook),
  Electron: brand(siElectron),
  "Node.js": brand(siNodedotjs),
  NestJS: brand(siNestjs),
  Go: brand(siGo),
  Gin: brand(siGin),
  PostgreSQL: brand(siPostgresql),
  Redis: brand(siRedis),
  MinIO: brand(siMinio),
  "Ory Kratos": brand(siOry),
  Vitest: brand(siVitest),
  Cypress: brand(siCypress),
  Docker: brand(siDocker),
  Kubernetes: brand(siKubernetes),
  Helm: brand(siHelm),
  "GitLab CI": brand(siGitlab),
  "GitHub Actions": brand(siGithubactions),
  "Google Cloud": brand(siGooglecloud),
  Turborepo: brand(siTurborepo),
  Clerk: brand(siClerk),
  "Backbone.js": brand(siBackbonedotjs),
  Pusher: brand(siPusher),
  Nginx: brand(siNginx),
  TypeORM: brand(siTypeorm),
  PWA: brand(siPwa),
  JWT: brand(siJsonwebtokens),
  // no official mark: drawn symbols
  Passkeys: {
    stroke: true,
    path: "M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a6 6 0 0 1 9.6-4.8M17.5 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17.5 14v7M17.5 17.5h2.5M17.5 20.5h2",
  },
  TOTP: { stroke: true, path: "M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 10.5v4l2.5 1.5M9.5 2h5M12 2v4" },
  WebSockets: { stroke: true, path: "M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4" },
  AWS: { stroke: true, path: "M7 18h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.1 4.5 4.5 0 0 0 7 18z" },
  Playwright: { stroke: true, path: "M3 5h18v14H3zM3 9h18M10.5 11.5l5 2.75-5 2.75z" },
};

export const socialIcons = {
  github: brand(siGithub),
  linkedin: {
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    color: "#0A66C2",
  } as TechIcon,
};

export const hasTechIcon = (name: string) => name in techIcons;
