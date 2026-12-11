export default function Contact() {
  return (
    <section className="section" id="contato">
      <div className="container reveal">
        <p className="section-label">
          <span className="mono">04.</span> Contato
        </p>
        <h3 className="section-title">Disponível para oportunidades como desenvolvedor júnior</h3>

        <div className="contact-card">
          <p className="contact-cmd mono" aria-hidden="true">
            <span className="t-prompt">$</span> ./vamos-conversar.sh
          </p>
          <p>
            Sou desenvolvedor júnior com experiência em front-end e back-end, disciplina
            e vontade de evoluir. Se você procura alguém para somar ao time,
            vamos conversar.
          </p>
          <div className="contact-actions">
            <a
              className="btn btn-primary"
              href="https://www.linkedin.com/in/giovanne-medeiros/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="btn btn-ghost"
              href="https://github.com/giovannemedeiros"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a className="btn btn-ghost" href="mailto:giovannemedeiros22@gmail.com">
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
