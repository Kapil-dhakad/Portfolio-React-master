import React from "react";
import "./Testimonial.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { Pagination } from "swiper";
import "swiper/css/pagination";
import profilePic1 from "../../img/sheriyans.webp";
import profilePic2 from "../../img/second.png";
import profilePic3 from "../../img/third.png";
import profilePic4 from "../../img/fouth.png";

const Testimonial = () => {
 const clients = [
  {
    img: profilePic1,
    review:
      "During my internship at Sheryians Coding School, I led a team for the Recruitment Hiring project. I handled coding, reviewing, and integrating features using MERN stack, React, and Node.js.",
  },
  {
    img: profilePic2,
    review:
      "I successfully developed multiple frontend components and integrated them with backend APIs, learning real-world software development practices.",
  },
  {
    img: profilePic3,
    review:
      "I improved my problem-solving skills by debugging issues and optimizing code, which helped the team deliver the project efficiently.",
  },
  {
    img: profilePic4,
    review:
      "This internship helped me gain hands-on experience with Git, GitHub, and collaborative project management, preparing me for real-world projects.",
  },
];


  return (
    <div className="t-wrapper" id="testimonial">
      <div className="t-heading">
       <span>During my internship, I delivered </span>
    <span>Exceptional Work </span>
    <span>on real projects...</span>
      <div className="blur t-blur1" style={{ background: "var(--purple)" }}></div>
      <div className="blur t-blur2" style={{ background: "skyblue" }}></div>

      </div>
      <Swiper
        // install Swiper modules
        modules={[Pagination]}
        slidesPerView={1}
        pagination={{ clickable: true }}
      >
        {clients.map((client, index) => {
          return (
            <SwiperSlide key={index}>
              <div className="testimonial">
                <img src={client.img} alt="" />
                <span>{client.review}</span>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default Testimonial;
