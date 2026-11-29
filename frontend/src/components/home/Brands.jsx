import React from "react";
import "../../styles/components/home/brands.scss";

const Brands = () => {
  const brands = [
    { name: "Vaillant", logo: "/images/brands/panasonic.svg" },
    { name: "Bosch", logo: "/images/brands/daikin.svg" },
    { name: "Saunier Duval", logo: "/images/brands/fronius.svg" },
    { name: "LG", logo: "/images/brands/foxess.svg" },
    { name: "AUX", logo: "/images/brands/mitsubishi.svg" },
    { name: "QIK", logo: "/images/brands/mitsubishi.svg" },
  ];

  return (
    <section className="brands">
      <div className="brands_container">
        <div className="brands_intro">
          <p className="brands_text">Zaufane marki</p>
          <div className="brands_line"></div>
        </div>
        <div className="brands_list">
          {brands.map((brand, index) => (
            <div key={index} className="brands_item">
              {/* Gdy będziesz miał logo, odkomentuj poniższe, a usuń span */}
              {/* <img src={brand.logo} alt={brand.name} title={brand.name} /> */}
              <span>{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// TEJ LINII BRAKOWAŁO:
export default Brands;
