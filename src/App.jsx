import { useState, useEffect } from "react";
import "./App.css";

const categories = ["All", "Starters", "Seafood", "Main Course", "Desserts"];

const dishes = [
  {
    name: "Goan Fish Curry",
    category: "Seafood",
    price: "₹320",
    image: "photo-1565299624946-b28f40a0ae38",
    description: "Traditional Goan curry with fresh local spices.",
  },
  {
    name: "Prawn Balchão",
    category: "Seafood",
    price: "₹380",
    image: "photo-1559737558-2f5a35f4523b",
    description: "A spicy and tangy Goan prawn delicacy.",
  },
  {
    name: "Chicken Cafreal",
    category: "Main Course",
    price: "₹290",
    image: "photo-1532550907401-a500c9a57435",
    description: "Chicken marinated in authentic cafreal masala.",
  },
  {
    name: "Paneer Tikka",
    category: "Starters",
    price: "₹240",
    image: "photo-1567188040759-fb8a883dc6d8",
    description: "Smoky paneer with traditional Indian spices.",
  },
  {
    name: "Fish Fingers",
    category: "Starters",
    price: "₹260",
    image: "photo-1519708227418-c8fd9a32b7a2",
    description: "Crispy golden fish fingers served fresh.",
  },
  {
    name: "Bebinca",
    category: "Desserts",
    price: "₹150",
    image: "photo-1488477181946-6428a0291777",
    description: "Traditional Goan layered dessert.",
  },
  {
    name: "Chocolate Brownie",
    category: "Desserts",
    price: "₹180",
    image: "photo-1606313564200-e75d5e30476c",
    description: "Rich chocolate brownie for dessert lovers.",
  },
  {
    name: "Chicken Xacuti",
    category: "Main Course",
    price: "₹310",
    image: "photo-1604908176997-125f25cc6f3d",
    description: "Classic Goan chicken curry with roasted spices.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const filteredDishes =
    activeCategory === "All"
      ? dishes
      : dishes.filter((dish) => dish.category === activeCategory);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div>
      <div className="announcement">
        A little taste of Goa, served with love.
      </div>

      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          coastal<span>bites.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav
          className={menuOpen ? "nav-links active" : "nav-links"}
          aria-label="Main navigation"
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>Our Story</a>
          <a href="#menu" onClick={closeMenu}>Menu</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Find a Table ↗
        </a>
      </header>

      <main>
        <section className="hero reveal" id="home">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <p className="eyebrow">
              WELCOME TO COASTAL BITES · A GOAN CUISINE CONCEPT
            </p>

            <h1>
              A taste of Goa.<br />
              <em>A feeling of home.</em>
            </h1>

            <p className="hero-description">
              Fresh flavours, coastal traditions and memorable meals.
              Explore a website concept inspired by the rich culinary
              heritage of Goa.
            </p>

            <div className="hero-buttons">
              <a href="#menu" className="primary-button">
                Explore Our Menu ↗
              </a>

              <a href="#about" className="text-button">
                Discover Our Story
              </a>
            </div>
          </div>

          <div className="hero-bottom">
            <span>FRESH INGREDIENTS</span>
            <span>AUTHENTIC GOAN FLAVOURS</span>
            <span>MADE WITH LOVE</span>
          </div>
        </section>

        <section className="intro section-padding reveal" id="about">
          <div className="intro-image">
            <img
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=75"
              alt="A selection of freshly prepared dishes"
              width="700"
              height="869"
              loading="lazy"
              decoding="async"
            />

            <div className="image-note">Made fresh. Served warm.</div>
          </div>

          <div className="intro-content">
            <p className="eyebrow green">A LITTLE ABOUT US</p>

            <h2>
              Good food brings people <em>together.</em>
            </h2>

            <p>
              At Coastal Bites, we believe every meal should feel special.
              Inspired by Goa's rich culinary heritage, this restaurant
              website concept brings together familiar flavours, fresh
              ingredients and a welcoming atmosphere.
            </p>

            <p>
              From traditional coastal favourites to comforting classics,
              discover a collection of dishes inspired by the flavours
              of Goa.
            </p>

            <a href="#menu" className="underlined-link">
              Explore the menu ↗
            </a>
          </div>
        </section>

        <section
          className="menu-section section-padding reveal"
          id="menu"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow green">MADE WITH LOVE</p>

              <h2>
                Something delicious <em>awaits.</em>
              </h2>
            </div>

            <p>
              A few favourites from our kitchen, prepared fresh
              and inspired by the flavours of the coast.
            </p>
          </div>

          <div className="menu-categories">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "category-btn active"
                    : "category-btn"
                }
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="dish-grid">
            {filteredDishes.map((dish) => (
              <article className="dish-card" key={dish.name}>
                <div className="dish-image">
                  <img
                    src={`https://images.unsplash.com/${dish.image}?auto=format&fit=crop&w=600&q=75`}
                    alt={`${dish.name} – sample menu dish`}
                    width="600"
                    height="400"
                    loading="lazy"
                    decoding="async"
                  />

                  <span>{dish.category}</span>
                </div>

                <div className="dish-info">
                  <div>
                    <h3>{dish.name}</h3>
                    <p>{dish.description}</p>
                  </div>

                  <strong>{dish.price}</strong>
                </div>
              </article>
            ))}
          </div>

          <p className="menu-note">
            * Sample menu and prices for this demonstration website.
          </p>
        </section>

        <section
          className="gallery-section section-padding reveal"
          id="gallery"
        >
          <div className="gallery-heading">
            <p className="eyebrow green">A FEAST FOR THE EYES</p>

            <h2>
              Made to be enjoyed.<br />
              <em>Remembered forever.</em>
            </h2>

            <p>
              A glimpse into the flavours and experiences
              that inspired Coastal Bites.
            </p>
          </div>

          <div className="gallery-grid">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=75"
              alt="A colourful prepared meal"
              width="700"
              height="467"
              loading="lazy"
              decoding="async"
            />

            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=75"
              alt="A fresh food bowl"
              width="700"
              height="467"
              loading="lazy"
              decoding="async"
            />

            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=75"
              alt="A selection of restaurant-style dishes"
              width="700"
              height="467"
              loading="lazy"
              decoding="async"
            />

            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=75"
              alt="A food photograph from the Coastal Bites gallery"
              width="700"
              height="467"
              loading="lazy"
              decoding="async"
            />
          </div>
        </section>

        <section
          className="contact-section section-padding reveal"
          id="contact"
        >
          <div>
            <p className="eyebrow green">A WEBSITE CONCEPT</p>

            <h2>
              Your next meal <em>starts here.</em>
            </h2>

            <p>
              Coastal Bites is a demonstration website inspired by
              Goa's coastal cuisine. Explore the sample menu and
              experience the design.
            </p>
          </div>

          <div className="contact-details">
            <div>
              <span>CONCEPT</span>
              <p>Goan Coastal Cuisine</p>
            </div>

            <div>
              <span>LOCATION INSPIRATION</span>
              <p>Goa, India</p>
            </div>

            <div>
              <span>WEBSITE STATUS</span>
              <p>Portfolio Demonstration</p>
            </div>

            <a href="#menu" className="primary-button">
              Explore Sample Menu ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          coastal<span>bites.</span>
        </a>

        <p>Inspired by the flavours of Goa.</p>

        <p>
          © 2026 Coastal Bites. Website concept for demonstration.
        </p>
      </footer>
    </div>
  );
}

export default App;