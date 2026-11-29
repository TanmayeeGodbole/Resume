import ProjectList from "../components/ProjectList";

const skills = {
  "Analysis and reporting": ["SQL", "Excel", "Power BI", "Tableau"],
  Engineering: ["Python", "Java", "Google Apps Script", "Machine learning"],
};

export default function Home() {
  return (
    <>
      <header className="bar">
        <a className="logo" href="#top">Your Name</a>
        <nav>
          <a href="#projects">Projects</a><a href="#skills">Skills</a>
          <a href="#experience">Experience</a><a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="top">
        <section className="hero">
          <h1>I turn messy business data into tools people use.</h1>
          <p>Data analyst and data engineer. I build dashboards, data pipelines and internal tools with Python, SQL, Power BI and Google Apps Script.</p>
          <a className="btn" href="#projects">See my projects</a>
          <a className="btn ghost" href="/resume.pdf">Download resume</a>
        </section>

        <section id="projects"><h2>Projects</h2><ProjectList /></section>

        <section id="skills">
          <h2>Skills</h2>
          {Object.entries(skills).map(([group, items]) => (
            <div className="skill-group" key={group}>
              <h3>{group}</h3>
              <ul className="chips">{items.map(s => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </section>

        <section id="experience">
          <h2>Experience and education</h2>
          <ul className="projects">
            <li className="project">
              <div><h3>MIS Executive</h3><span className="stack">Best Kitchenette</span></div>
              <p>Ran MIS reporting and built internal systems for the company. Add 2–3 results with numbers, such as hours saved or reports automated.</p>
            </li>
            <li className="project">
              <div><h3>B.Tech, Electronics and Telecommunication</h3><span className="stack">Vishwakarma Institute of Information Technology, Pune · 2023–present</span></div>
              <p>Add relevant coursework, grades or achievements.</p>
            </li>
          </ul>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>Open to data analyst and data engineer roles.</p>
          <p><a href="mailto:you@example.com">you@example.com</a> · <a href="https://github.com/yourname">GitHub</a> · <a href="https://linkedin.com/in/yourname">LinkedIn</a></p>
        </section>
      </main>
      <footer>© {new Date().getFullYear()} TANMAYEE GODBOLE</footer>
    </>
  );
}
