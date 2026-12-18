const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-text">
        <h3>Learning About Web Creation</h3>

        <h2>
          Building Skills <br /> Building Knowledge
        </h2>

        <p>
          I am a passionate web developer and designer with a love for creating
          beautiful and functional websites. I have experience in HTML, CSS,
          JavaScript, and various frameworks.
        </p>

        <ul>
          <li>✔ Practical hands-on learning</li>
          <li>✔ Expert Instructor</li>
          <li>✔ Flexible Learning Schedule</li>
        </ul>

        <a href="#classes" className="btn">
          Explore Classes
        </a>
      </div>

      <div className="about-image">
        <img src="/images/banner-image.png" alt="Students learning digital skills" />
      </div>
    </section>
  );
}

export default About
