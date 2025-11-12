import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Carousel() {
  return (
    <main>
      <section className="container-fluid px-0 mb-0 pb-0">
        <div
          id="carouselExampleIndicators"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
          data-bs-interval="3000"
        >
          {/* Carousel Inner */}
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src={
                  new URL("../wallpapers/SPC_wallpaper.png", import.meta.url)
                    .href
                }
                className="d-block w-100 img-fluid"
                alt="SPC Wallpaper"
              />
            </div>
            <div className="carousel-item">
              <img
                src={
                  new URL(
                    "../wallpapers/SPC_special_offer.png",
                    import.meta.url
                  ).href
                }
                className="d-block w-100 img-fluid"
                alt="SPC Special Offer"
              />
            </div>
            <div className="carousel-item">
              <img
                src="../wallpapers/SPC_sofia_headline.jpg"
                className="d-block w-100 img-fluid"
                alt="SPC Sofia Headline"
              />
            </div>
            <div className="carousel-item">
              <img
                src={
                  new URL("../wallpapers/SPC_green_pods.png", import.meta.url)
                    .href
                }
                className="d-block w-100 img-fluid"
                alt="SPC Green Pods"
              />
            </div>
          </div>

          {/* Carousel Indicators */}
          <div className="carousel-indicators">
            <button
              type="button"
              style={{ backgroundColor: "gray" }}
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              style={{ backgroundColor: "gray" }}
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
            <button
              type="button"
              style={{ backgroundColor: "gray" }}
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="2"
              aria-label="Slide 3"
            ></button>
            <button
              type="button"
              style={{ backgroundColor: "gray" }}
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="3"
              aria-label="Slide 4"
            ></button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Carousel;
