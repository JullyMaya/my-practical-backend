import { useNavigate } from "react-router-dom";
import "./Service.css";

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: "💻",
      title: "Web Development",
      description:
        "Learn how to build modern, responsive websites using HTML, CSS, JavaScript, and React.",
    },
    {
      icon: "📚",
      title: "Online Learning",
      description:
        "Access learning materials and educational resources to improve your knowledge and skills.",
    },
    {
      icon: "👨‍🏫",
      title: "Expert Guidance",
      description:
        "Get guidance and support as you learn new concepts and work on practical projects.",
    },
    {
      icon: "🚀",
      title: "Practical Projects",
      description:
        "Apply what you learn by building real-world projects that demonstrate your abilities.",
    },
    {
      icon: "🎯",
      title: "Career Development",
      description:
        "Develop practical skills that can help you prepare for internships and future job opportunities.",
    },
    {
      icon: "🤝",
      title: "Student Community",
      description:
        "Connect with other learners, share ideas, and grow together in a supportive learning environment.",
    },
  ];

  return (
    <div className="services-page" id="service">
      <section className="services-hero">
        <p className="services-subtitle">WHAT WE OFFER</p>

        <h1>Our Services</h1>

        <p className="services-intro">
          Empowering students with practical knowledge, modern technology,
          and the skills they need to succeed in the digital world.
        </p>

        <button
          className="services-cta"
          onClick={() => navigate("/login")}
        >
          Get Started
        </button>
      </section>

      <section className="services-content">
        <div className="services-heading">
          <h2>Explore Our Services</h2>
          <p>
            Discover the resources and opportunities available to help you
            achieve your learning goals.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <button
                className="service-link"
                onClick={() => navigate("/login")}
              >
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="services-bottom">
        <h2>Ready to Start Learning?</h2>

        <p>
          Take the next step toward developing your skills and building
          your future.
        </p>

        <button
          className="services-cta"
          onClick={() => navigate("/login")}
        >
          Join Us Today
        </button>
      </section>
    </div>
  );
};

export default Services;