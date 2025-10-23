const About = () => {
  return (
    <section className="page about-page">
      <div className="page-intro">
        <span className="page-intro__eyebrow">Made by city locals</span>
        <h1>About Book_A_Taxi</h1>
        <p>
          We launched Book_A_Taxi to bring an electric, neon-charged rideshare
          experience to communities that crave reliability without losing flair.
        </p>
      </div>

      <div className="about-panels">
        <article>
          <h2>Curated driver network</h2>
          <p>
            Every driver is vetted through enhanced background checks, hospitality
            training, and quarterly ride-quality reviews. We invest in our drivers
            so they can invest in your ride.
          </p>
        </article>
        <article>
          <h2>Human + AI dispatch</h2>
          <p>
            Our dispatch blend combines instant AI routing with live concierges who
            handle complex itineraries, event takeovers, and late-night rescue rides.
          </p>
        </article>
        <article>
          <h2>Community-first mindset</h2>
          <p>
            From supporting local nightlife to partnering with airports, our
            collaborations keep cities moving while reducing congestion and wait
            times.
          </p>
        </article>
      </div>

      <div className="stats stats--glow">
        <article>
          <span className="stat__value">12K+</span>
          <span className="stat__label">Trips completed with 5★ ratings</span>
        </article>
        <article>
          <span className="stat__value">68%</span>
          <span className="stat__label">Rides scheduled ahead of time</span>
        </article>
        <article>
          <span className="stat__value">35</span>
          <span className="stat__label">Local neighborhoods covered today</span>
        </article>
      </div>
    </section>
  )
}

export default About
