const services = [
  {
    title: 'City Rides',
    description:
      'Glow-up your commute with pick-ups in under five minutes across the metro core.',
    icon: '🚕',
  },
  {
    title: 'Airport Transfers',
    description:
      'Flight-tracked arrivals and buffer time so you land, grab coffee, and go.',
    icon: '🛫',
  },
  {
    title: 'Corporate Accounts',
    description:
      'Centralized billing, concierge scheduling, and premium fleets for teams.',
    icon: '💼',
  },
  {
    title: 'Event Shuttles',
    description:
      'Custom routing for weddings, festivals, and VIP nights that demand sparkle.',
    icon: '🎉',
  },
  {
    title: 'Accessible Transport',
    description:
      'Wheelchair-friendly vehicles and trained drivers to support every rider.',
    icon: '♿',
  },
  {
    title: 'Shared Glow',
    description:
      'Split the fare, keep the vibes—multi-stop rides designed for friend crews.',
    icon: '🌈',
  },
]

const Services = () => {
  return (
    <section className="page services-page">
      <div className="page-intro">
        <span className="page-intro__eyebrow">Pick your perfect ride</span>
        <h1>Services</h1>
        <p>
          Choose a vibe that matches your destination. Every service brings smart
          routing, driver messaging, and a sprinkle of neon energy.
        </p>
      </div>
      <div className="service-grid">
        {services.map((service) => (
          <article key={service.title} className="service-card">
            <span aria-hidden="true" className="service-card__icon">
              {service.icon}
            </span>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Services
