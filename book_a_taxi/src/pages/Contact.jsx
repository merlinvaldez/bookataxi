import { Link } from 'react-router-dom'

const Contact = () => {
  return (
    <section className="page contact-page">
      <div className="page-intro">
        <span className="page-intro__eyebrow">We’re always on</span>
        <h1>Contact Us</h1>
        <p>
          Whether you need to adjust a pickup, plan a corporate shuttle, or rave
          about a stellar driver, our crew is ready around the clock.
        </p>
      </div>
      <div className="contact-grid">
        <article>
          <h2>Customer Support</h2>
          <p>Phone: <a href="tel:+18005551234">+1 (800) 555-1234</a></p>
          <p>Email: <a href="mailto:support@bookataxi.com">support@bookataxi.com</a></p>
          <p>Live chat: Tap the bubble inside the app</p>
        </article>
        <article>
          <h2>Visit Our Studio</h2>
          <p>123 Mobility Lane</p>
          <p>Suite 400</p>
          <p>Metropolis, NY 10001</p>
        </article>
        <article>
          <h2>Operating Hours</h2>
          <p>Live dispatch: 24/7</p>
          <p>Glow concierge desk: 7:00 AM – 11:00 PM EST</p>
        </article>
        <article>
          <h2>Partnerships</h2>
          <p>Email: <a href="mailto:partners@bookataxi.com">partners@bookataxi.com</a></p>
          <p>Let’s light up your next event together.</p>
        </article>
      </div>
      <aside className="contact-cta">
        <h2>Planning something big?</h2>
        <p>
          Our event specialists can spin up multi-stop shuttles, VIP fleets, and
          after-party routes with live rider dashboards.
        </p>
        <Link className="button button--primary" to="/services">
          Chat with an event planner
        </Link>
      </aside>
    </section>
  )
}

export default Contact
