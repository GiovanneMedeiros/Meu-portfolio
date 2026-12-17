import CountUp from "./CountUp.jsx";
import { projects } from "../data/projects.js";

const STATS = [
  { value: 12, suffix: "/2026", label: "conclusão de Ciência da Computação" },
  { value: projects.length, suffix: "", label: "projetos publicados" },
];

export default function About() {
  return (
    <section className="section" id="sobre">
      <div className="container reveal">
        <p className="section-label">
          <span className="mono">01.</span> Sobre Mim
        </p>
        <h3 className="section-title">Quem está por trás do código</h3>

        <div className="about-grid">
          <p className="section-text">
            Sou Giovanne Medeiros, formando em Ciência da Computação
            (dezembro de 2026), com foco em desenvolvimento full-stack.
            Construo interfaces com React e TypeScript, APIs com Node.js, Python e
            C#/.NET e uso SQL com PostgreSQL e Supabase para dados, com versionamento
            em Git e GitHub, testes e CI. Uso IA (Claude e Claude Code) no dia a
            dia para desenvolver, revisar e testar código. Estou buscando
            contribuir com um time de desenvolvimento enquanto amplio minhas
            habilidades técnicas.
          </p>

          <ul className="stats">
            {STATS.map((stat) => (
              <li className="stat" key={stat.label}>
                <strong className="stat-number">
                  <CountUp to={stat.value} />
                  {stat.suffix}
                </strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
