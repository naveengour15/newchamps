import React from "react";
import Common from './Common';

import srcImg from "./assets/yoga-logo.png";
import srcImg1 from "./assets/yoga-10.jpg";
import srcImg2 from "./assets/yoga-11.jpg";
function Home() {
  return (
    <>
       <Common
        name="Welcome to Newchamps Your Space for Yoga, Balance & Wellness"
        imgSrc={srcImg}
        imgSrc1={srcImg1}
        imgSrc2={srcImg2}
        visit="/contact"
        btnName="Get Started"
         />
    </>
  );
}

export default Home;