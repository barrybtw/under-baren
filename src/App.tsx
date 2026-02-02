import { useState, useEffect } from "react";
import "./App.css";

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  price: string;
  description: string;
}

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const events: Event[] = [
    {
      id: 1,
      title: "Fredag Night Fever",
      date: "31. Januar 2026",
      time: "23:00 - 05:00",
      price: "80 kr",
      description: "DJ Jonas spiller årets hotteste tracks",
    },
    {
      id: 2,
      title: "Lørdag Lockdown",
      date: "1. Februar 2026",
      time: "23:00 - 06:00",
      price: "100 kr",
      description: "Elektronisk musik med DJ Maria & DJ Peter",
    },
    {
      id: 3,
      title: "90'er Night",
      date: "7. Februar 2026",
      time: "22:00 - 05:00",
      price: "70 kr",
      description: "De bedste hits fra 90'erne",
    },
    {
      id: 4,
      title: "Under Buret Carnival",
      date: "14. Februar 2026",
      time: "21:00 - 06:00",
      price: "150 kr",
      description: "Valentinsdag special med live musik",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const response = await fetch("http://localhost:3001/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitMessage({
          type: "success",
          text: data.message,
        });
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setSubmitMessage({
          type: "error",
          text: data.message,
        });
      }
    } catch (error) {
      setSubmitMessage({
        type: "error",
        text: "Der opstod en fejl. Tjek om serveren kører.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          <div className="logo">Under Buret</div>
          <ul className="nav-menu">
            <li>
              <a onClick={() => scrollToSection("home")}>Hjem</a>
            </li>
            <li>
              <a onClick={() => scrollToSection("about")}>Om Os</a>
            </li>
            <li>
              <a onClick={() => scrollToSection("events")}>Events</a>
            </li>
            <li>
              <a onClick={() => scrollToSection("gallery")}>Galleri</a>
            </li>
            <li>
              <a onClick={() => scrollToSection("contact")}>Kontakt</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Under Buret</h1>
          <p className="hero-subtitle">Aalborgs Fedeste Natklub</p>
          <p className="hero-tagline">Hvor natten kommer til live</p>
          <div className="cta-group">
            <button
              className="cta-button"
              onClick={() => scrollToSection("events")}
            >
              Se Kommende Events
            </button>
            <button className="book-table-button">Book Bord</button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">Velkommen til Under Buret</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                Under Buret er Aalborgs nyeste og mest spændende natklub,
                beliggende i hjertet af byen. Vi tilbyder en unik oplevelse med
                topmoderne lyd- og lysudstyr, internationale DJ's, og en
                atmosfære der er i verdensklasse.
              </p>
              <p>
                Vores mission er at skabe uforglemmelige nætter med fantastisk
                musik, gode drinks og en energi der får dig til at danse til
                solopgang.
              </p>
              <div className="features">
                <div className="feature">
                  <span className="feature-icon">🎵</span>
                  <h3>Top DJ's</h3>
                  <p>Nationale og internationale DJ's hver weekend</p>
                </div>
                <div className="feature">
                  <span className="feature-icon">🍸</span>
                  <h3>Premium Bar</h3>
                  <p>Eksklusive cocktails og drinks</p>
                </div>
                <div className="feature">
                  <span className="feature-icon">✨</span>
                  <h3>Moderne Faciliteter</h3>
                  <p>State-of-the-art lyd og lys</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="events">
        <div className="container">
          <h2 className="section-title">Kommende Events</h2>
          <div className="events-grid">
            {events.map((event) => (
              <div key={event.id} className="event-card">
                <div className="event-date-badge">
                  <span className="event-day">{event.date.split(" ")[0]}</span>
                  <span className="event-month">
                    {event.date.split(" ")[1]}
                  </span>
                </div>
                <h3 className="event-title">{event.title}</h3>
                <p className="event-time">🕐 {event.time}</p>
                <p className="event-description">{event.description}</p>
                <div className="event-footer">
                  <span className="event-price">{event.price}</span>
                  <button className="event-button">Køb Billet</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="gallery">
        <div className="container">
          <h2 className="section-title">Galleri</h2>
          <div className="gallery-grid">
            <div
              className="gallery-item"
              style={{
                background:
                  "url('https://scontent-cph2-1.xx.fbcdn.net/v/t39.30808-6/481993901_606454189037323_1748584015483268988_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=k1gT1gBCTl8Q7kNvwGFQUdZ&_nc_oc=Adn3oDXJwFOSpOlC0XtAInWaWhNpCJ4ZMJ1Zsiis68BaGJZo-3gSQEFcVidLmYYFaHk&_nc_zt=23&_nc_ht=scontent-cph2-1.xx&_nc_gid=BAC1Y_mttmjmAtI84QGUvA&oh=00_Afo0wIbQpHVEcVo2pnm4YUUUFsZVuIkeUgcwTJZ9X9Hcmg&oe=69824300')",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
              }}
            >
              <div className="gallery-overlay">
                <p>Dansegulvet</p>
              </div>
            </div>
            <div
              className="gallery-item"
              style={{
                background:
                  "url('https://scontent-cph2-1.xx.fbcdn.net/v/t39.30808-6/481993901_606454189037323_1748584015483268988_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=k1gT1gBCTl8Q7kNvwGFQUdZ&_nc_oc=Adn3oDXJwFOSpOlC0XtAInWaWhNpCJ4ZMJ1Zsiis68BaGJZo-3gSQEFcVidLmYYFaHk&_nc_zt=23&_nc_ht=scontent-cph2-1.xx&_nc_gid=BAC1Y_mttmjmAtI84QGUvA&oh=00_Afo0wIbQpHVEcVo2pnm4YUUUFsZVuIkeUgcwTJZ9X9Hcmg&oe=69824300')",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
              }}
            >
              <div className="gallery-overlay">
                <p>VIP Lounge</p>
              </div>
            </div>
            <div
              className="gallery-item"
              style={{
                background:
                  "url('https://scontent-cph2-1.xx.fbcdn.net/v/t39.30808-6/481993901_606454189037323_1748584015483268988_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=k1gT1gBCTl8Q7kNvwGFQUdZ&_nc_oc=Adn3oDXJwFOSpOlC0XtAInWaWhNpCJ4ZMJ1Zsiis68BaGJZo-3gSQEFcVidLmYYFaHk&_nc_zt=23&_nc_ht=scontent-cph2-1.xx&_nc_gid=BAC1Y_mttmjmAtI84QGUvA&oh=00_Afo0wIbQpHVEcVo2pnm4YUUUFsZVuIkeUgcwTJZ9X9Hcmg&oe=69824300')",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
              }}
            >
              <div className="gallery-overlay">
                <p>DJ Booth</p>
              </div>
            </div>
            <div
              className="gallery-item"
              style={{
                background:
                  "url('https://scontent-cph2-1.xx.fbcdn.net/v/t39.30808-6/481993901_606454189037323_1748584015483268988_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=k1gT1gBCTl8Q7kNvwGFQUdZ&_nc_oc=Adn3oDXJwFOSpOlC0XtAInWaWhNpCJ4ZMJ1Zsiis68BaGJZo-3gSQEFcVidLmYYFaHk&_nc_zt=23&_nc_ht=scontent-cph2-1.xx&_nc_gid=BAC1Y_mttmjmAtI84QGUvA&oh=00_Afo0wIbQpHVEcVo2pnm4YUUUFsZVuIkeUgcwTJZ9X9Hcmg&oe=69824300')",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
              }}
            >
              <div className="gallery-overlay">
                <p>Bar Området</p>
              </div>
            </div>
            <div
              className="gallery-item"
              style={{
                background:
                  "url('https://scontent-cph2-1.xx.fbcdn.net/v/t39.30808-6/481993901_606454189037323_1748584015483268988_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=k1gT1gBCTl8Q7kNvwGFQUdZ&_nc_oc=Adn3oDXJwFOSpOlC0XtAInWaWhNpCJ4ZMJ1Zsiis68BaGJZo-3gSQEFcVidLmYYFaHk&_nc_zt=23&_nc_ht=scontent-cph2-1.xx&_nc_gid=BAC1Y_mttmjmAtI84QGUvA&oh=00_Afo0wIbQpHVEcVo2pnm4YUUUFsZVuIkeUgcwTJZ9X9Hcmg&oe=69824300')",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
              }}
            >
              <div className="gallery-overlay">
                <p>Lounge</p>
              </div>
            </div>
            <div
              className="gallery-item"
              style={{
                background:
                  "url('https://scontent-cph2-1.xx.fbcdn.net/v/t39.30808-6/481993901_606454189037323_1748584015483268988_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=k1gT1gBCTl8Q7kNvwGFQUdZ&_nc_oc=Adn3oDXJwFOSpOlC0XtAInWaWhNpCJ4ZMJ1Zsiis68BaGJZo-3gSQEFcVidLmYYFaHk&_nc_zt=23&_nc_ht=scontent-cph2-1.xx&_nc_gid=BAC1Y_mttmjmAtI84QGUvA&oh=00_Afo0wIbQpHVEcVo2pnm4YUUUFsZVuIkeUgcwTJZ9X9Hcmg&oe=69824300')",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
              }}
            >
              <div className="gallery-overlay">
                <p>Entré</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Kontakt & Åbningstider</h2>
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Besøg Os</h3>
              <p>
                📍 Jomfru Ane Gade 42
                <br />
                9000 Aalborg, Danmark
              </p>
              <p>📞 +45 98 12 34 56</p>
              <p>✉️ info@underburet.dk</p>

              <h3 style={{ marginTop: "2rem" }}>Åbningstider</h3>
              <p>Torsdag - Lørdag: 23:00 - 05:00</p>
              <p>Søndag - Onsdag: Lukket</p>

              <h3 style={{ marginTop: "2rem" }}>Aldersgrænse</h3>
              <p>18+ (ID-krav ved indgang)</p>
            </div>
            <div className="contact-form">
              <h3>Send Os En Besked</h3>
              {submitMessage && (
                <div
                  className={`form-message ${submitMessage.type}`}
                  style={{
                    padding: "1rem",
                    marginBottom: "1rem",
                    borderRadius: "10px",
                    backgroundColor:
                      submitMessage.type === "success"
                        ? "rgba(67, 233, 123, 0.2)"
                        : "rgba(245, 87, 108, 0.2)",
                    border: `1px solid ${
                      submitMessage.type === "success"
                        ? "rgba(67, 233, 123, 0.5)"
                        : "rgba(245, 87, 108, 0.5)"
                    }`,
                    color:
                      submitMessage.type === "success" ? "#43e97b" : "#f5576c",
                  }}
                >
                  {submitMessage.text}
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="Dit Navn"
                  className="form-input"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Din Email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="text"
                  name="subject"
                  placeholder="Emne"
                  className="form-input"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                />
                <textarea
                  name="message"
                  placeholder="Din Besked"
                  className="form-textarea"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
                <button
                  type="submit"
                  className="submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sender..." : "Send Besked"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Under Buret</h4>
              <p>Aalborgs fedeste natklub siden 2023</p>
            </div>
            <div className="footer-section">
              <h4>Følg Os</h4>
              <div className="social-links">
                <a href="#">Facebook</a>
                <a href="#">Instagram</a>
                <a href="#">TikTok</a>
              </div>
            </div>
            <div className="footer-section">
              <h4>Links</h4>
              <a href="#">Privatlivspolitik</a>
              <a href="#">Handelsbetingelser</a>
              <a href="#">Karriere</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Under Buret. Alle rettigheder forbeholdt.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
