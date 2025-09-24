import List from "@mui/material/List";
import React from "react";
import { NavLink } from "react-bootstrap";

function Common(props) {
  return (
    <>
     <div className="container-fluid mb-5 mt-10">
        <div className="row">
          <div className="col-md-6 pt-5 pt-lg-0 order-2 order-lg-1">
              <h1>{props.name}</h1>
            
              <p>At Newchamps, we believe yoga is more than just movement—it’s 
              a way of living. Whether you’re stepping onto the mat for the 
              first time or have been practicing for years, this is your home 
              for inspiration, guidance, and growth.

              न्यू चैंप्स योग में, हम मानते हैं कि योग सिर्फ अभ्यास नहीं — यह एक जीवनशैली है। हमारा लक्ष्य है योग को हर किसी के लिए सरल, प्रेरणादायक और परिवर्तनकारी बनाना।

हम पारंपरिक योग ज्ञान को आधुनिक तकनीकों के साथ जोड़ते हैं, ताकि शुरुआती से लेकर अनुभवी तक सभी अपने स्तर पर लाभ पा सकें। चाहे आपका उद्देश्य लचीलापन बढ़ाना, तनाव कम करना, शक्ति प्राप्त करना या आंतरिक शांति पाना हो — हम आपके साथ इस यात्रा में हैं।

✨ न्यू चैंप्स योग के साथ, अपने जीवन में संतुलन और ऊर्जा पाएं।
              </p>
              <h3>🌿 What You’ll Find Here</h3>
              <ul>
                <li>Yoga for All Levels – Beginner to advanced poses, simple tutorials, and step-by-step guides.</li>
                <li>Mindfulness & Meditation – Practices to calm the mind, reduce stress, and find inner peace.</li>
                <li>Healthy Lifestyle Tips – Nutrition, breathing techniques, and holistic wellness practices.</li>
                <li>Personal Stories & Insights – Real experiences to inspire your own yoga journey.</li>
              </ul>

              <h3>🌿 योग से जुड़ी सेवाएँ</h3>
              <ul>
                <li>योग सभी स्तरों के लिए – शुरुआती से लेकर उन्नत आसनों तक, सरल ट्यूटोरियल और चरण-दर-चरण मार्गदर्शन।</li> 
                <li>माइंडफुलनेस और ध्यान – मन को शांत करने, तनाव कम करने और आंतरिक शांति पाने के अभ्यास। </li>
                <li>स्वस्थ जीवन शैली टिप्स – पोषण, श्वास तकनीक और समग्र स्वास्थ्य के लिए मार्गदर्शन।</li>
                <li>व्यक्तिगत अनुभव और अंतर्दृष्टियाँ – वास्तविक अनुभव जो आपकी योग यात्रा को प्रेरित करें।</li> 
              </ul>

              <h3>✨ Why Yoga?</h3>
              <p>Yoga is more than flexibility—it’s strength, balance, clarity, and self-discovery. Even a few minutes of daily practice can transform your body, refresh your mind, and uplift your spirit.</p>
              <h3>✨ योग क्यों?</h3>
              <p>योग सिर्फ लचीलापन नहीं है — यह शक्ति, संतुलन, स्पष्टता और आत्म-अन्वेषण है। रोज़ाना कुछ ही मिनटों का अभ्यास आपके शरीर को बदल सकता है, मन को ताज़ा कर सकता है और आत्मा को ऊर्जावान बना सकता है।</p>

              <h3>💫 Join the Journey</h3>
              <p>Roll out your mat, take a deep breath, and let’s explore yoga together. Subscribe to our blog for weekly practices, wellness tips, and motivation to keep you connected with your highest self.</p>
              
               <h3>💫 यात्रा में शामिल हों</h3>
                <p>अपना योगा मैट बिछाएँ, गहरी साँस लें, और चलिए योग की इस यात्रा को साथ में अनुभव करें। हमारे ब्लॉग को सब्सक्राइब करें और पाएँ साप्ताहिक अभ्यास, स्वास्थ्य सुझाव और प्रेरणा जो आपको आपके सर्वोच्च स्वरूप से जोड़ें रखें।</p>
 <p>👉 Start your journey today with us: </p>
              <NavLink href={props.visit} className="btn-get-started">{props.btnName}</NavLink>
          </div>
          <div className="col-md-6 order-2 order-lg-1 header-img">
              <img src={props.imgSrc}  className="img-fluid animated mb-5" style={{width: "534px",}} alt="home img" />
              <span className="mt-10">
              <img src={props.imgSrc1}  className="img-fluid animated  mb-5" style={{width: "534px",}} alt="home img" />
              </span>
              <span className="mt-10">
              <img src={props.imgSrc2}  className="img-fluid animated  mb-5" style={{width: "534px",}} alt="home img" />
              </span>
          </div>
      </div>
    </div>
    </>
  )
}
export default Common;