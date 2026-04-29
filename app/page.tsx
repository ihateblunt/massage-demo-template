import { config } from "../config";

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      {/* ===== NAV ===== */}
      <nav className="nav">
        <div className="nav-inner">
          <a href="/" className="nav-logo">{config.name}</a>
          <ul className="nav-menu">
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li>
              <a
                href={config.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                Book Now
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <main>
        {/* ===== HERO ===== */}
        <section className="hero">
          <p className="hero-eyebrow">Welcome to {config.name}</p>
          <h1>{config.tagline}</h1>
          <p className="hero-address">{config.address}</p>
          <div className="hero-actions">
            <a
              href={config.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
            >
              Book Now
            </a>
            <a href="#services" className="btn btn-outline-light">
              View Services
            </a>
          </div>
        </section>

        {/* ===== ACCENT STRIP ===== */}
        <div className="accent-strip" aria-hidden="true">
          <div className="accent-strip-inner">
            {config.services.map((service, i) => (
              <div key={service.number} className="accent-strip-item">
                <span className="strip-text">{service.title}</span>
                {i < config.services.length - 1 && (
                  <span className="strip-diamond">◆</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ===== SERVICES ===== */}
        <section className="services" id="services">
          <div className="services-header">
            <p className="section-label">What We Offer</p>
            <h2 className="section-title">Our Services</h2>
          </div>
          <div className="services-grid">
            {config.services.map((service) => (
              <article key={service.number} className="service-card">
                <span className="service-num">{service.number}</span>
                <h3 className="service-name">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <div className="service-prices">
                  {service.prices.map((p, i) => (
                    <div key={i} className="price-item">
                      <span className="price-label">{p.label}</span>
                      <span className="price-value">{p.price}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ===== ABOUT ===== */}
        <section className="about" id="about">
          <div className="about-inner">
            <div className="about-visual" aria-hidden="true">
              <div className="about-visual-frame">
                <span className="about-visual-wordmark">
                  Pure<br />Wellness
                </span>
                <span className="about-visual-line" />
                <span className="about-visual-sub">Est. Riverside, CA</span>
              </div>
            </div>
            <div className="about-content">
              <p className="about-label">Our Story</p>
              <h2>Healing Hands,<br />Peaceful Spaces</h2>
              <p className="about-body">
                At {config.name}, we believe that true wellness begins with expert care in a
                space designed to feel like a sanctuary. Our certified massage therapists bring
                years of training and genuine passion to every session.
              </p>
              <p className="about-body">
                Every room is private, immaculately clean, and thoughtfully arranged for your
                comfort. Whether you need relief from chronic pain, recovery support, or simply
                want to unwind — we tailor every treatment to your needs.
              </p>
              <ul className="about-features">
                <li>Licensed &amp; certified therapists</li>
                <li>Clean, private treatment rooms</li>
                <li>Open 7 days — {config.hours[0].time}</li>
                <li>Couples &amp; individual sessions available</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ===== TESTIMONIAL ===== */}
        <section className="testimonial">
          <p className="testimonial-stars" aria-label="5 stars">★★★★★</p>
          <blockquote>
            &ldquo;The best massage I&apos;ve ever had. The room was immaculate, the therapist
            was incredibly skilled, and I left feeling completely renewed. I&apos;ll be back
            every month without question.&rdquo;
          </blockquote>
          <cite className="testimonial-cite">— Happy Client · Google Review</cite>
        </section>

        {/* ===== CONTACT ===== */}
        <section className="contact" id="contact">
          {/* Booking callout — 3 options */}
          <div className="booking-callout">
            <div className="booking-card booking-card--call">
              <p className="booking-card-eyebrow">Call to Book</p>
              <p className="booking-card-title">Ready to book your session?</p>
              <a href={config.bookingUrl} className="booking-phone-btn">
                {config.phone}
              </a>
            </div>

            <div className="booking-card">
              <p className="booking-card-eyebrow">Walk-ins Welcome</p>
              <p className="booking-card-title">No appointment needed</p>
              <p className="booking-card-body">
                Walk-ins welcome any day of the week during business hours.
              </p>
            </div>

            <div className="booking-card">
              <p className="booking-card-eyebrow">Send a Message</p>
              <p className="booking-card-title">Have a question?</p>
              <p className="booking-card-body">
                Use the form below and we&apos;ll get back to you.
              </p>
              <a href="#contact-form" className="booking-scroll-link">
                Leave a message &darr;
              </a>
            </div>
          </div>

          <div className="contact-inner">
            {/* Left — info + map */}
            <div className="contact-info">
              <h2>Visit Us</h2>

              <div className="contact-block">
                <p className="contact-block-label">Address</p>
                <p className="contact-block-value">{config.address}</p>
              </div>

              <div className="contact-block">
                <p className="contact-block-label">Phone</p>
                <p className="contact-block-value">
                  <a href={`tel:${config.phone.replace(/\D/g, "")}`}>
                    {config.phone}
                  </a>
                </p>
              </div>

              <div className="contact-block">
                <p className="contact-block-label">Hours</p>
                <ul className="hours-table">
                  {config.hours.map((h, i) => (
                    <li key={i}>
                      <span>{h.day}</span>
                      <span>{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <iframe
                src={config.googleMapsEmbed}
                className="contact-map"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${config.name} location map`}
              />
            </div>

            {/* Right — form */}
            <div className="contact-form-col">
              <h2>Send a Message</h2>
              <form className="contact-form" id="contact-form">
                <div className="form-row">
                  <label className="form-label" htmlFor="name">Name</label>
                  <input
                    className="form-input"
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    autoComplete="name"
                  />
                </div>

                <div className="form-row">
                  <label className="form-label" htmlFor="phone">Phone</label>
                  <input
                    className="form-input"
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="(123) 456-7890"
                    autoComplete="tel"
                  />
                </div>

                <div className="form-row">
                  <label className="form-label" htmlFor="service">Service</label>
                  <select className="form-select" id="service" name="service" defaultValue="">
                    <option value="" disabled>Select a service</option>
                    {config.services.map((s) => (
                      <option key={s.number} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </div>

                <div className="form-row">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    className="form-textarea"
                    id="message"
                    name="message"
                    placeholder="Tell us how we can help..."
                    rows={4}
                  />
                </div>

                <div className="form-submit">
                  <a
                    href={config.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-accent"
                    style={{ display: "block", textAlign: "center" }}
                  >
                    Book Online
                  </a>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <p className="footer-logo">{config.name}</p>
              <p className="footer-tagline">{config.tagline}</p>
            </div>
            <div className="footer-details">
              <p>{config.address}</p>
              <p>
                <a href={`tel:${config.phone.replace(/\D/g, "")}`}>{config.phone}</a>
              </p>
              <p>{config.hours[0].day} &middot; {config.hours[0].time}</p>
            </div>
          </div>
          <hr className="footer-divider" />
          <p className="footer-copy">
            &copy; {year} {config.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
