import React, { useContext } from "react";
import "./Portfolio.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Sidebar from "../../img/sidebar.png";
import Ecommerce from "../../img/ai-trip.png";
import HOC from "../../img/shipra.png";
import MusicApp from "../../img/shoping.png";
import designer from "../../img/dark-designer.png";
import netflix from "../../img/netflix-new.png";
import { themeContext } from "../../Context";

const Portfolio = () => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;

  return (
    <div className="portfolio" id="portfolio">
      {/* heading */}
      <span style={{ color: darkMode ? "white" : "" }}>Recent Projects</span>

      {/* slider */}
      <Swiper
        spaceBetween={24}
        slidesPerView={3}
        grabCursor={true}
        className="portfolio-slider"
        breakpoints={{
          0: { slidesPerView: 1 },
          480: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
        }}
      >
        <SwiperSlide>
          <a
            href="https://tomatoo-pq7b.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
            aria-label="Food Ordering Website - opens in new tab"
            style={{ "--btn-color": "#ff7043" }}
          >
            <div className="project-media">
              <img src={Sidebar} alt="Food Ordering Website" />
              <div className="project-overlay">
                <div className="project-badges">
                  <span>Full Stack</span>
                </div>
                <div className="project-info">
                  <div className="project-title">Food Ordering Website</div>
                  <button className="project-btn">View Project</button>
                </div>
              </div>
            </div>
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a
            href="https://loquacious-cascaron-bf0a80.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
            aria-label="AI Trip Generator - opens in new tab"
            style={{ "--btn-color": "#3b82f6" }}
          >
            <div className="project-media">
              <img src={Ecommerce} alt="AI Trip Generator" />
              <div className="project-overlay">
                <div className="project-badges">
                  <span>React</span>
                  <span>AI</span>
                </div>
                <div className="project-info">
                  <div className="project-title">AI Trip Generator</div>
                  <button className="project-btn">View Project</button>
                </div>
              </div>
            </div>
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a
            href="https://shopme-chi.vercel.app/#"
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
            aria-label="Shop Me App - opens in new tab"
            style={{ "--btn-color": "#10b981" }}
          >
            <div className="project-media">
              <img src={MusicApp} alt="Shop Me App" />
              <div className="project-overlay">
                <div className="project-badges">
                  <span>React</span>
                </div>
                <div className="project-info">
                  <div className="project-title">Shop Me App</div>
                  <button className="project-btn">View Project</button>
                </div>
              </div>
            </div>
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a
            href="https://kapilsvirtualassistance.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
            aria-label="Advance virtual assistants - opens in new tab"
            style={{ "--btn-color": "#8b5cf6" }}
          >
            <div className="project-media">
              <img src={HOC} alt="Advance virtual assistants" />
              <div className="project-overlay">
                <div className="project-badges">
                  <span>React</span>
                </div>
                <div className="project-info">
                  <div className="project-title">Advance virtual assistants</div>
                  <button className="project-btn">View Project</button>
                </div>
              </div>
            </div>
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a
            href="https://darkdesigner.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
            aria-label="Designer - opens in new tab"
            style={{ "--btn-color": "#f59e0b" }}
          >
            <div className="project-media">
              <img src={designer} alt="Designer" />
              <div className="project-overlay">
                <div className="project-badges">
                  <span>React</span>
                </div>
                <div className="project-info">
                  <div className="project-title">Designer</div>
                  <button className="project-btn">View Project</button>
                </div>
              </div>
            </div>
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a
            href="https://effulgent-cascaron-6ae41d.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
            aria-label="Netflix clone - opens in new tab"
            style={{ "--btn-color": "#e50914" }}
          >
            <div className="project-media">
              <img src={netflix} alt="netflix" />
              <div className="project-overlay">
                <div className="project-badges">
                  <span>HTML</span>
                  <span>CSS</span>
                </div>
                <div className="project-info">
                  <div className="project-title">Netflix</div>
                  <button className="project-btn">View Project</button>
                </div>
              </div>
            </div>
          </a>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Portfolio;
