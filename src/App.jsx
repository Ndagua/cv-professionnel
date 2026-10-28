import "./App.css";

function App() {
  return (
    <main className="page">
      <div className="actions">
        <button type="button" onClick={() => window.print()}>
          Imprimer / Enregistrer en PDF
        </button>
      </div>

      <article className="cv">
        <header className="cv-header">
          <h1>Madicke Diaby</h1>
          <p className="job-title">Ingénieur en Génie Logiciel</p>

          <ul className="contact">
            <li>Dakar, Sénégal</li>
            <li>
              <a href="tel:+221770000000">+221 77 379 53 12</a>
            </li>
            <li>
              <a href="mailto:prenom.nom@email.com">
                diabymadicke9@gmail.com
              </a>
            </li>
          </ul>
        </header>

        <section className="section">
          <h2>Profil professionnel</h2>
          <p>
            Professionnel motivé et rigoureux, doté d’un bon sens de
            l’organisation et d’un excellent esprit d’équipe. Je souhaite
            mettre mes compétences au service d’une entreprise et contribuer
            à la réussite de ses projets.
          </p>
        </section>

        <section className="section">
          <h2>Expériences professionnelles</h2>

          <div className="entry">
            <div className="entry-heading">
              <h3>Intitulé du poste</h3>
              <span className="date">2023 – Aujourd’hui</span>
            </div>
            <p className="organization">Nom de l’entreprise — Dakar</p>
            <ul>
              <li>Assurer le suivi des activités et des dossiers du service.</li>
              <li>Collaborer avec l’équipe pour atteindre les objectifs fixés.</li>
              <li>Participer à l’amélioration des méthodes de travail.</li>
            </ul>
          </div>

          <div className="entry">
            <div className="entry-heading">
              <h3>Stagiaire — Intitulé du poste</h3>
              <span className="date">2022 – 2023</span>
            </div>
            <p className="organization">Nom de l’entreprise — Dakar</p>
            <ul>
              <li>Accompagner l’équipe dans ses missions quotidiennes.</li>
              <li>Préparer et mettre à jour les documents de travail.</li>
              <li>Rédiger des comptes rendus et suivre les tâches confiées.</li>
            </ul>
          </div>
        </section>

        <section className="section">
          <h2>Formation</h2>

          <div className="entry">
            <div className="entry-heading">
              <h3>Licence — Génie Logiciel</h3>
              <span className="date">2025 – 2027</span>
            </div>
            <p className="organization">
              Institut Superieur d'Informatique — Dakar
            </p>
          </div>

          <div className="entry">
            <div className="entry-heading">
              <h3>Baccalauréat — Série S2</h3>
              <span className="date">2023</span>
            </div>
            <p className="organization">CSPA — Dakar</p>
          </div>
        </section>

        <section className="section">
          <h2>Compétences</h2>
          <ul className="skills">
            <li>Maîtrise des outils bureautiques : Word, Excel, PowerPoint</li>
            <li>Maîtrise des langages de programmation : Python, JavaScript, HTML, CSS, C++</li>
            <li>Communication écrite et orale</li>
            <li>Travail en équipe et autonomie</li>
          </ul>
        </section>

        <section className="section">
          <h2>Langues</h2>
          <ul className="languages">
            <li><strong>Français :</strong> courant</li>
            <li><strong>Anglais :</strong> courant</li>
          </ul>
        </section>

        <section className="section">
          <h2>Centres d’intérêt</h2>
          <p>Lecture, sport, jeux videos, nouvelles technologies et bénévolat.</p>
        </section>
      </article>
    </main>
  );
}

export default App;