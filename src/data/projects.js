import fileConverterWebImage from "../../assets/projects/file-converter-web.png";
import agendaSaudeImage from "../../assets/projects/agenda-saude.png";
import ararasAcaiImage from "../../assets/projects/araras acai.png";
import financeTrackImage from "../../assets/projects/finance track.png";
import smartlocationImage from "../../assets/projects/smartlocation.png";
import elisandraImage from "../../assets/projects/site-elisandra.png";
import medLembreImage from "../../assets/projects/medlembre.png";
import bimFlowImage from "../../assets/projects/bimflow.svg";

export const projects = [
  {
    title: "FinanceTrack",
    description:
      "Controle financeiro pessoal em produção: receitas, despesas, cartões e faturas em um só painel. Login por e-mail e Google, importação de CSV, plano Premium com pagamento integrado, funções de servidor em TypeScript e testes automatizados.",
    technologies: ["React", "JavaScript", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL"],
    image: financeTrackImage,
    alt: "Página inicial do FinanceTrack com cartões de bancos e resumo de gastos do mês",
    demoLink: "https://financetrackbr.com.br/",
    githubLink: "https://github.com/GiovanneMedeiros/finance-track",
    category: ["frontend", "backend"],
  },
  {
    title: "MedLembre",
    description:
      "Aplicação web instalável (PWA) de lembretes de medicamentos, com notificações push no horário certo, confirmação de doses, cadastro de familiares e contatos de emergência, relatórios semanais e planos de assinatura. Monorepo com front-end em React e API em NestJS.",
    technologies: ["TypeScript", "React", "Vite", "Tailwind CSS", "NestJS", "Prisma", "PostgreSQL", "Supabase", "PWA"],
    image: medLembreImage,
    alt: "Página inicial do MedLembre com lembretes de medicamentos no celular",
    demoLink: "https://www.medlembre.com.br/",
    githubLink: "https://github.com/GiovanneMedeiros/MedLembre",
    category: ["frontend", "backend", "api"],
  },
  {
    title: "AgendaSaúde | Análise de faltas em clínicas",
    description:
      "Importa agendas em CSV e Excel, trata e valida os dados e mostra em um painel onde as faltas de pacientes se concentram. SQL puro sobre SQLite, resumo para a operação com a API do Claude, testes automatizados e CI.",
    technologies: ["Python", "pandas", "SQL", "Streamlit", "Claude API", "pytest", "GitHub Actions"],
    image: agendaSaudeImage,
    alt: "Painel do AgendaSaúde com taxa de falta, ocupação e gráficos de faltas",
    demoLink: "",
    githubLink: "https://github.com/GiovanneMedeiros/agenda-saude",
    category: ["backend"],
  },
  {
    title: "BimFlow | Automações para Revit com IA",
    description:
      "Add-in para Revit 2025/2026 em C# (.NET 8) com quatro ferramentas: gerar pranchas, numerar ambientes, verificar o modelo e exportar quantitativos. Inclui uma ponte TCP local com token para um servidor MCP, que permite a agentes de IA operarem o Revit. Lógica de negócio isolada em um Core com 69 testes unitários e CI com release automática.",
    technologies: ["C#", ".NET 8", "Revit API", "MCP", "xUnit", "GitHub Actions"],
    image: bimFlowImage,
    alt: "Painel do BimFlow com as ferramentas de pranchas, ambientes, verificação e quantitativos",
    demoLink: "",
    githubLink: "https://github.com/GiovanneMedeiros/bimflow",
    category: ["backend", "api"],
  },
  {
    title: "Sistema de Fidelidade Arara's Açaí",
    description:
      "Plataforma de fidelidade para gestão de clientes, pontos e recompensas, com autenticação e painel administrativo completo.",
    technologies: ["JavaScript (ES6+)", "React", "HTML5", "CSS3", "Supabase", "REST API", "PostgreSQL"],
    image: ararasAcaiImage,
    alt: "Painel do sistema de fidelidade Arara's Açaí",
    demoLink: "https://www.ararasacai.com/login",
    githubLink: "",
    privateCode: true,
    category: ["frontend", "backend"],
  },
  {
    title: "File Conversion API",
    description:
      "Aplicação para converter arquivos, com interface em React e API em Node.js. Usa arquitetura modular, filas assíncronas com Redis, processamento em background e histórico de conversões.",
    technologies: ["Node.js", "Express", "Redis", "React", "Docker", "REST API"],
    image: fileConverterWebImage,
    alt: "Interface web de conversão de arquivos",
    demoLink: "https://file-conversion-api.vercel.app",
    githubLink: "https://github.com/GiovanneMedeiros/file-conversion-api",
    category: ["frontend", "backend", "api"],
  },
  {
    title: "Smartlocation",
    description:
      "Aplicação web de geomarketing com mapa interativo e painel de análise regional para identificar oportunidades comerciais com base em fluxo de pessoas, concorrência, acessibilidade e custo estimado.",
    technologies: ["React", "JavaScript", "Leaflet", "Node.js", "Express", "Vite"],
    image: smartlocationImage,
    alt: "Aplicação Smartlocation com mapa interativo de geomarketing",
    demoLink: "",
    githubLink: "https://github.com/GiovanneMedeiros/smartlocation",
    category: ["frontend", "backend"],
    inDevelopment: true,
  },
  {
    title: "Elisandra Miellis | Imóveis de Alto Padrão",
    description:
      "Landing page para corretora de imóveis de médio e alto padrão, com foco em conversão e navegação clara.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: elisandraImage,
    alt: "Landing page imobiliária de alto padrão",
    demoLink: "https://giovannemedeiros.github.io/Elisandra-Miellis/",
    githubLink: "https://github.com/giovannemedeiros/Elisandra-Miellis",
    category: "frontend",
  },
];
