const libooRoutes = {
  detail: "/apps/liboo",
  privacy: "/apps/liboo/privacy",
  terms: "/apps/liboo/terms",
  support: "/apps/liboo/support",
};

export const apps = [
  {
    id: "liboo",
    slug: "liboo",
    name: "Liboo",
    category: "Produtividade e leitura",
    status: "App em destaque",
    summary:
      "Um aplicativo pensado para organizar leituras, referências e rotinas de acompanhamento com uma experiência leve e confiável.",
    description:
      "Liboo inaugura o ecossistema gabuy com uma base institucional completa: apresentação do produto, suporte e documentos legais organizados por rota.",
    highlight:
      "Primeiro app oficial da plataforma, com estrutura pronta para crescer sem perder consistência.",
    features: [
      "Página dedicada do produto com navegação clara.",
      "Documentos de privacidade e termos isolados por app.",
      "Canal de suporte pronto para evoluir para uma central de ajuda.",
    ],
    routes: libooRoutes,
    legalUpdatedAt: "20 de abril de 2026",
  },
];

export const featuredApp = apps[0];

export function findAppBySlug(slug) {
  return apps.find((app) => app.slug === slug);
}
