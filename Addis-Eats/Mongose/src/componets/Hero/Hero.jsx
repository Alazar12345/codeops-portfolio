import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>
          Authentic Ethiopian Taste Delivered To You
        </h1>

        <p>
          Experience traditional Ethiopian dishes made with fresh
          ingredients and authentic flavors.
        </p>

        <button>
          Explore Menu
        </button>

      </div>


      <div className="hero-img">

        <img 
          src="/images/Ethiopan.jpg"
          alt="Ethiopian food"
        />

      </div>

    </section>
  );
}

export default Hero;