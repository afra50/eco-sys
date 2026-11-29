import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Zap } from "lucide-react";
import Button from "../ui/Button";
import "../../styles/components/home/hero.scss";

// --- IMPORTY ZDJĘĆ Z FOLDERU SRC ---
import heroPompa from "../../images/pomp.webp";
import heroFoto from "../../images/fotoprzem7.webp";
import heroKlima from "../../images/klim.webp";
import heroHeat from "../../images/hero-heat.webp";
import heroWodkan from "../../images/hero-wodkan.webp";
import heroWent from "../../images/rekup.webp";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Stany do obsługi przesunięcia palcem (Swipe) na telefonach
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const slides = [
    {
      id: 1,
      productType: "Pompy Ciepła",
      productTitle: "Oszczędne ogrzewanie",
      productDesc:
        "Ciepło i komfort w Twoim domu przez cały rok dzięki hybrydowej technologii.",
      productLink: "/pompy-ciepla",
      img: heroPompa,
      customClass: "hero_slider_slide--pompa",
    },
    {
      id: 2,
      productType: "Fotowoltaika",
      productTitle: "Darmowy prąd ze słońca",
      productDesc:
        "Zainwestuj w panele fotowoltaiczne i zyskaj niezależność energetyczną.",
      productLink: "/fotowoltaika",
      img: heroFoto,
    },
    {
      id: 3,
      productType: "Klimatyzacja",
      productTitle: "Komfort i świeżość",
      productDesc:
        "Nowoczesna klimatyzacja i wentylacja dopasowana do potrzeb Twojej rodziny.",
      productLink: "/klimatyzacja",
      img: heroKlima,
    },
    {
      id: 4,
      productType: "Ogrzewanie Podłogowe",
      productTitle: "Komfort ciepłej podłogi",
      productDesc:
        "Równomierny rozkład temperatury, brak grzejników i wyższa efektywność współpracy z pompą ciepła.",
      productLink: "/ogrzewanie-podlogowe",
      img: heroHeat,
    },
    {
      id: 5,
      productType: "Instalacje Wod-Kan",
      productTitle: "Niezawodne instalacje",
      productDesc:
        "Kompleksowe wykonawstwo instalacji wodno-kanalizacyjnych z gwarancją bezpieczeństwa i trwałości.",
      productLink: "/wod-kan",
      img: heroWodkan,
    },
    {
      id: 6,
      productType: "Wentylacja i Rekuperacja",
      productTitle: "Świeże i zdrowe powietrze",
      productDesc:
        "Systemy wentylacji z odzyskiem ciepła. Oddychaj czystym powietrzem i obniż koszty ogrzewania budynku.",
      productLink: "/wentylacje",
      img: heroWent,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () =>
    setCurrentSlide(currentSlide === slides.length - 1 ? 0 : currentSlide + 1);
  const prevSlide = () =>
    setCurrentSlide(currentSlide === 0 ? slides.length - 1 : currentSlide - 1);

  // --- FUNKCJE SWIPE ---
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) nextSlide();
    if (isRightSwipe) prevSlide();

    // Reset po swipe
    setTouchStart(0);
    setTouchEnd(0);
  };

  return (
    <section
      className="hero_slider"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`hero_slider_slide ${index === currentSlide ? "active" : ""} ${slide.customClass || ""}`}
        >
          <div className="hero_slider_bg">
            <img src={slide.img} alt={slide.productTitle} />
            <div className="hero_slider_overlay hero_slider_overlay_glow"></div>
          </div>

          <div className="hero_slider_sidebar">
            <div className="hero_slider_sidebar_content">
              <div className="hero_slider_product_meta">
                <Zap size={20} className="hero_slider_product_icon" />
                <p className="hero_slider_product_type">{slide.productType}</p>
              </div>

              <h1 className="hero_slider_product_title">
                {slide.productTitle}
              </h1>
              <p className="hero_slider_product_desc">{slide.productDesc}</p>

              <div className="hero_slider_actions">
                <Button to={slide.productLink} variant="primary">
                  Dowiedz się więcej
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        className="hero_slider_arrow hero_slider_arrow_left"
        onClick={prevSlide}
      >
        <ChevronLeft size={36} />
      </button>
      <button
        className="hero_slider_arrow hero_slider_arrow_right"
        onClick={nextSlide}
      >
        <ChevronRight size={36} />
      </button>

      <div className="hero_slider_dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`hero_slider_dot ${index === currentSlide ? "active" : ""}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
