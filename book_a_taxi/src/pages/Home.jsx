import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <section className="page home-page">
      <div className="hero hero--spotlight">
        <span className="hero__badge">New · Multi-stop routing now live</span>
        <h1 className="hero__title">
          Tap. Ride. <span className="hero__accent">Glow.</span>
        </h1>
        <p className="hero__subtitle">
          Just like your favorite rideshare apps, Book_A_Taxi blends stylish rides,
          upfront pricing, and live driver tracking—made for city nights and sunrise
          airport drop-offs alike.
        </p>
        <ul className="hero__list">
          <li>Match with top-rated drivers averaging 4.9★</li>
          <li>Schedule ahead or hop in within minutes, 24/7</li>
          <li>Earn ride credits every time you share a trip</li>
        </ul>
        <div className="hero__actions">
          <Link className="button button--primary" to="/book">
            Book a Ride
          </Link>
          <Link className="button button--ghost" to="/services">
            See Ride Options
          </Link>
          <Link className="button button--outline" to="/about">
            Meet the Team
          </Link>
        </div>
        <div className="hero__stats">
          <article>
            <strong>12k+</strong>
            <span>Five-star trips completed</span>
          </article>
          <article>
            <strong>3 min</strong>
            <span>Average wait in metro zones</span>
          </article>
          <article>
            <strong>92%</strong>
            <span>Riders rebook after their first trip</span>
          </article>
        </div>
      </div>

      <section className="home-section" aria-label="Why riders choose Book_A_Taxi">
        <header className="home-section__header">
          <h2>Why riders switch to Book_A_Taxi</h2>
          <p>
            We embraced the energy and polish of modern rideshare experiences and
            layered it with concierge-level service, so every pickup feels premium.
          </p>
        </header>
        <div className="spotlight-grid">
          <article className="highlight-card">
            <h3 className="highlight-card__title">Driver excellence</h3>
            <p>
              Hand-selected professionals with annual safety refreshers and
              real-time quality monitoring on every ride.
            </p>
          </article>
          <article className="highlight-card">
            <h3 className="highlight-card__title">Anytime rides</h3>
            <p>
              Instant confirmations across the city with surge-free pricing for
              late nights, game days, and early flights.
            </p>
          </article>
          <article className="highlight-card">
            <h3 className="highlight-card__title">Fleet that flexes</h3>
            <p>
              Luxe sedans, shared shuttles, and accessible vans—always show up in
              signature gradients so you spot us first.
            </p>
          </article>
          <article className="highlight-card">
            <h3 className="highlight-card__title">Rewards on repeat</h3>
            <p>
              Share rides, earn credits, and unlock VIP upgrades for weekend getaways
              or big moments.
            </p>
          </article>
        </div>
      </section>

      <section className="home-section home-section--alt" aria-label="How it works">
        <header className="home-section__header">
          <h2>Ride flow that feels effortless</h2>
          <p>Three simple steps to get moving fast—no extra taps or surprises.</p>
        </header>
        <div className="journey-steps">
          <article>
            <span className="journey-step__number">1</span>
            <h3>Set your vibe</h3>
            <p>
              Pick your vibe—from quiet commutes to party playlists—and add stops so
              everyone gets home happy.
            </p>
          </article>
          <article>
            <span className="journey-step__number">2</span>
            <h3>Match instantly</h3>
            <p>
              Our smart matching pairs you with drivers nearby and shows your pickup
              ETA with live location sharing.
            </p>
          </article>
          <article>
            <span className="journey-step__number">3</span>
            <h3>Arrive glowing</h3>
            <p>
              Pay in-app, split fares, and rate the ride. Credits drop automatically
              for your next adventure.
            </p>
          </article>
        </div>
      </section>
    </section>
  )
}

export default Home
