import React, { useContext } from "react";
import "./Works.css";
import Upwork from "../../img/react.png";
import Fiverr from "../../img/mongodb-icon.png";
import Amazon from "../../img/sher2.png";
import Shopify from "../../img/github.png";
import Facebook from "../../img/node.png";
import { themeContext } from "../../Context";
import { motion } from "framer-motion";
import {Link} from 'react-scroll'
const Works = () => {
  // context
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;

  // transition
  return (
    <div className="works" id="works">
      {/* left side */}
      <div className="w-left">
        <div className="awesome">
          {/* dark Mode */}
          <span style={{ color: darkMode ? "white" : "" }}>
            Technologies & Projects
          </span>
          <span>My Skills</span>
          <spane>
             During my internship at Sheryians Coding School, I led a team for the  
            <br />
            Recruitment Hiring project. I was responsible for coding, reviewing, 
            <br />
             and integrating features, ensuring the project was delivered efficiently 
            <br />
             using MERN stack, React, and Node.js.
          </spane>
          <Link to="contact" smooth={true} spy={true}>
            <button className="button s-button">Hire Me</button>
          </Link>
          <div
            className="blur s-blur1"
            style={{ background: "#ABF1FF94" }}
          ></div>
        </div>

        {/* right side */}
      </div>
      <div className="w-right">
        <motion.div
          initial={{ rotate: 45 }}
          whileInView={{ rotate: 0 }}
          viewport={{ margin: "-40px" }}
          transition={{ duration: 3.5, type: "spring" }}
          className="w-mainCircle"
        >
          <div className="w-secCircle">
            <img src={Upwork} alt="" style={{width: '150px'}} />
          </div>
          <div className="w-secCircle">
            <img src={Fiverr} alt=""  style={{width: '250px'}} />
          </div>
          <div className="w-secCircle">
            <img src={Amazon} alt="" style={{width: '450px'}} />
          </div>{" "}
          <div className="w-secCircle">
            <img src={Shopify} alt="" style={{width: '300px'}} />
          </div>
          <div className="w-secCircle">
            <img src={Facebook} alt="" style={{width: '150px'}} />
          </div>
        </motion.div>
        {/* background Circles */}
        <div className="w-backCircle blueCircle"></div>
        <div className="w-backCircle yellowCircle"></div>
      </div>
    </div>
  );
};

export default Works;
