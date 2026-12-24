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
    price: "₹280",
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
  name: "Chicken Vindaloo",
  category: "Main Course",
  price: "₹340",
  image: "photo-1532550907401-a500c9a57435",
  description: "A traditional Goan curry with bold spices and rich flavour."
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
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>Our Story</a>
          <a href="#menu" onClick={closeMenu}>Menu</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a href="#contact" className="nav-button">Find a Table ↗</a>
      </header>

      <main>
        <section className="hero" id="home reveal">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <p className="eyebrow">WELCOME TO COASTAL BITES · MAPUSA, GOA</p>

            <h1>
              A taste of Goa.<br />
              <em>A feeling of home.</em>
            </h1>

            <p className="hero-description">
              Fresh flavours, coastal traditions and memorable meals.
              Experience the authentic taste of Goa at Coastal Bites.
            </p>

            <div className="hero-buttons">
              <a href="#menu" className="primary-button">Explore Our Menu ↗</a>
              <a href="#about" className="text-button">Discover Our Story</a>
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
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900"
              alt="Freshly prepared food"
            />
            <div className="image-note">Made fresh. Served warm.</div>
          </div>

          <div className="intro-content">
            <p className="eyebrow green">A LITTLE ABOUT US</p>
            <h2>Good food brings people <em>together.</em></h2>

            <p>
              At Coastal Bites, we believe every meal should feel special.
              Inspired by Goa's rich culinary heritage, we bring together
              familiar flavours, fresh ingredients and a welcoming atmosphere.
            </p>

            <p>
              Whether you're stopping by for a quick lunch or enjoying
              dinner with family, there's always a place for you here.
            </p>

            <a href="#contact" className="underlined-link">
              Come visit us ↗
            </a>
          </div>
        </section>

<section className="menu-section section-padding reveal" id="menu">

  <div className="section-heading">
    <div>
      <p className="eyebrow green">MADE WITH LOVE</p>
      <h2>Something delicious <em>awaits.</em></h2>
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
        className={activeCategory === category ? "category-btn active" : "category-btn"}
        onClick={() => setActiveCategory(category)}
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
            src={`https://images.unsplash.com/${dish.image}?w=700`}
            alt={dish.name}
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

        <section className="gallery-section section-padding reveal" id="gallery">
  <div className="gallery-heading">
    <p className="eyebrow green">A FEAST FOR THE EYES</p>
    <h2>Made to be enjoyed.<br /><em>Remembered forever.</em></h2>
    <p>A glimpse into the flavours and experiences of Coastal Bites.</p>
  </div>

  <div className="gallery-grid">
    <img src="https://images.unsplash.com/photo-1547592180-85f173990554?w=800" alt="Freshly prepared food" />
    <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800" alt="Fresh food bowl" />
    <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800" alt="Restaurant meal" />
    <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800" alt="Delicious pizza" />
  </div>
</section>

        <section className="contact-section section-padding reveal" id="contact">
          <div>
            <p className="eyebrow green">COME SAY HELLO</p>
            <h2>Your table is <em>waiting.</em></h2>
            <p>
              Drop by Coastal Bites and enjoy a little taste of Goa.
              We'd love to welcome you.
            </p>
          </div>

          <div className="contact-details">
            <div>
              <span>FIND US</span>
              <p>Mapusa, Goa, India</p>
            </div>

            <div>
              <span>OPENING HOURS</span>
              <p>Monday – Sunday<br />10:00 AM – 11:00 PM</p>
            </div>

            <div>
              <span>GET IN TOUCH</span>
              <p>Contact details coming soon</p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Mapusa+Goa"
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              Get Directions ↗
              <div className="map-container">
  <iframe
    title="Coastal Bites Location"
    src="https://www.google.com/maps?q=Mapusa%2C%20Goa&output=embed"
    width="100%"
    height="350"
    style={{ border: 0 }}
    loading="lazy"
    allowFullScreen
  ></iframe>
</div>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">coastal<span>bites.</span></a>
        <p>Made with love in Goa.</p>
        <p>© 2026 Coastal Bites. All rights reserved.</p>
        <a
  href="https://wa.me/?text=Hello%20Coastal%20Bites!%20I%20would%20like%20to%20enquire%20about%20a%20table."
  className="whatsapp-button"
  target="_blank"
  rel="noreferrer"
  aria-label="Enquire about a reservation on WhatsApp"
>
  WhatsApp ↗
</a>
      </footer>
    </div>
  );
}

export default App;