import "./index.css";
import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";
import SharpLoginDesign from "./SharpLoginDesign";
import Register from "./screens/Register";
import About from "./screens/About";
import Services from "./screens/Service";




// HERO SECTION
// TESTIMONIALS SECTION
// function Testimonials() {
//   const testimonials = [
//     {
//       image: "/images/User.jpg",
//       name: "Juliet Chioma",
//       text: "I had no prior knowledge of sewing before I got here, but right now, I can comfortably draft patterns.",
//     },
//     {
//       image: "/images/User.jpg",
//       name: "Jully Maya",
//       text: "I had no prior knowledge of sewing before I got here, but right now, I can comfortably draft patterns.",
//     },
//     {
//       image: "/images/User.jpg",
//       name: "Jane Frances",
//       text: "I had no prior knowledge of sewing before I got here, but right now, I can comfortably draft patterns.",
//     },
//   ];

//   return (
//     <section id="testimonials">
//       <h4>TESTIMONIALS</h4>
//       <h2>Feedback From Our Students</h2>

//       <div className="testimonial-container">
//         {testimonials.map((testimonial, index) => (
//           <div className="card" key={index}>
//             <img src={testimonial.image} alt={testimonial.name} />
//             <h3>{testimonial.name}</h3>
//             <p>{testimonial.text}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// CALL TO ACTION SECTION

// // FOOTER
// function Footer() {
//   return (
//     <footer className="footer" id="contact">
//       <div className="footer-container">
//         <div className="footer-box">
//           <h2>Our Digital Skills Academy</h2>
//           <p>Empowering students with practical digital skills for a better future.</p>
//         </div>

//         <div className="footer-box">
//           <h3>Quick Links</h3>
//           <a href="/#home">Home</a>
//           <a href="/#about">About</a>
//           <a href="/#service">Courses</a>
//           <a href="/#contact">Contact</a>
//         </div>

//         <div className="footer-box">
//           <h3>Contact Us</h3>
//           <p>Email: info@example.com</p>
//           <p>Phone: +234 800 000 0000</p>
//           <p>Owerri, Imo State</p>
//         </div>
//       </div>

//       <div className="copyright">
//         <p>&copy; 2026 Our Digital Skills Academy. All Rights Reserved.</p>
//       </div>
//     </footer>
//   );
// }

// function About() {
//   return (
//     <section id="about">
//       <h4>ABOUT US</h4>
//       <h2>Practical Skills for a Brighter Future</h2>
//       <p>
//         We help students build practical digital skills through hands-on
//         learning and expert guidance.
//       </p>
//     </section>
//   );
// }

// function Navbar() {
//   return (
//     <nav className="navbar">
//       <Link to="/" className="navbar-brand">Class Practical</Link>
//       <div className="navbar-links">
//         <Link to="/#home">Home</Link>
//         <Link to="/#about">About</Link>
//         <Link to="/#testimonials">Testimonials</Link>
//         <Link to="/#contact">Contact</Link>
//         <Link to="/login">Login</Link>
//         <Link to="/register">Register</Link>
//       </div>
//     </nav>
//   );
// }




function Navbar() {
    return (
      <nav className="navbar">
        <Link to="/" className="navbar-brand">Class Practical</Link>
        <div className="navbar-links">
          <Link to="/#home">Home</Link>
          <Link to="/#about">About</Link>
          <Link to="/#testimonials">Testimonials</Link>
          <Link to="/#contact">Contact</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>
    );
  }

  function Hero() {
    return (
      <section className="hero" id="home">
        <h1>Build Practical Skills for Your Future</h1>
        <p>Learn practical skills through hands-on courses and expert guidance.</p>
        <Link to="/register" className="btn">Get Started</Link>
      </section>
    );
  }

  function HomeAbout() {
  return (
    <section id="about">
      <h4>ABOUT US</h4>
      <h2>Practical Skills for a Brighter Future</h2>
      <p>
        We help students build practical digital skills through hands-on
        learning and expert guidance.
      </p>
    </section>
  );
}

function CTA() {
  return (
    <section className="cta">
      <h2>Ready to Build Your Future?</h2>
      <p>Start learning practical skills with us today.</p>
      <Link to="/register" className="btn">Get Started</Link>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      image: "/images/User.jpg",
      name: "Juliet Chioma",
      text: "I had no prior knowledge of sewing before I got here, but right now, I can comfortably draft patterns.",
    },
    {
      image: "/images/User.jpg",
      name: "Jully Maya",
      text: "I had no prior knowledge of sewing before I got here, but right now, I can comfortably draft patterns.",
    },
    {
      image: "/images/User.jpg",
      name: "Jane Frances",
      text: "I had no prior knowledge of sewing before I got here, but right now, I can comfortably draft patterns.",
    },
  ];

  return (
    <section id="testimonials">
      <h4>TESTIMONIALS</h4>
      <h2>Feedback From Our Students</h2>
      <div className="testimonial-container">
        {testimonials.map((testimonial) => (
          <div className="card" key={testimonial.name}>
            <img src={testimonial.image} alt={testimonial.name} />
            <h3>{testimonial.name}</h3>
            <p>{testimonial.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-box">
          <h2>Our Digital Skills Academy</h2>
          <p>Empowering students with practical digital skills for a better future.</p>
        </div>
        <div className="footer-box">
          <h3>Quick Links</h3>
          <a href="/#home">Home</a>
          <a href="/#about">About</a>
          <a href="/#testimonials">Testimonials</a>
        </div>
        <div className="footer-box">
          <h3>Contact Us</h3>
          <p>Email: info@example.com</p>
          <p>Phone: +234 800 000 0000</p>
          <p>Owerri, Imo State</p>
        </div>
      </div>
      <div className="copyright">
        <p>&copy; 2026 Our Digital Skills Academy. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <HomeAbout />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}

function UserDetails() {
  const { id } = useParams();

  return <h1>User Details: {id}</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<SharpLoginDesign />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/register" element={<Register />} />
        <Route path="/users/:id" element={<UserDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;