import { Link } from 'react-router-dom'
import './Cta.css'

const Cta = () => {
  return (
    <section className="cta">
      <div className="cta-content">
        <h2>Ready To Start Your Learning Journey?</h2>

        <p>
          Join Us Today And Start Learning Practical Digital <br /> Skills That
          Can Transform Your Future.
        </p>

        <Link to="/login" className="cta-button">
          Get Started
        </Link>
      </div>
    </section>
  )
}

export default Cta
