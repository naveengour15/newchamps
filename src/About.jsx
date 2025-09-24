import React from "react";

import Common from './CommonAbout';

import srcImg from "./assets/yoga-12.jpg";
import srcImg1 from "./assets/yoga-13.jpg";
import srcImg2 from "./assets/yoga-14.jpg";
function About() {
  return (
    <>
         <Common
        name="Welcome to About Page"
        imgSrc={srcImg}
        imgSrc1={srcImg1}
        imgSrc2={srcImg2}
        visit="/contact"
        btnName="Get Started"
         />
    </>
  );
}

export default About;