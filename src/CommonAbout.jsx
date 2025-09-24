import List from "@mui/material/List";
import React from "react";
import { NavLink } from "react-bootstrap";

function CommonAbout(props) {
  return (
    <>
     <div className="container-fluid mb-5 mt-10">
        <div className="row">
          <div className="col-md-6 pt-5 pt-lg-0 order-2 order-lg-1">
              <h1>{props.name}</h1>
            
              <p>At New Champs Yoga, we believe yoga is more than just a practice — it’s a lifestyle. Founded with the vision of bringing harmony to body, mind, and soul, our mission is to make yoga accessible, inspiring, and transformative for everyone.

              Our approach blends traditional wisdom with modern techniques, offering classes, guidance, and programs that suit beginners, advanced practitioners, and everyone in between. Whether you want to improve flexibility, reduce stress, build strength, or simply find inner peace, we are here to guide your journey.
              
                  <br />न्यू चैंप्स योग में, हम मानते हैं कि योग सिर्फ एक अभ्यास नहीं है — यह एक जीवनशैली है। शरीर, मन और आत्मा में संतुलन लाने के दृष्टिकोण के साथ स्थापित, हमारा उद्देश्य योग को हर किसी के लिए सुलभ, प्रेरणादायक और परिवर्तनकारी बनाना है।

              हमारा दृष्टिकोण पारंपरिक योग ज्ञान को आधुनिक तकनीकों के साथ जोड़ता है, जिसमें ऐसे क्लास, मार्गदर्शन और कार्यक्रम शामिल हैं जो शुरुआती, अनुभवी और बीच के स्तर के सभी योगाभ्यासकों के लिए उपयुक्त हैं। चाहे आप लचीलापन बढ़ाना चाहते हों, तनाव कम करना चाहते हों, शक्ति प्राप्त करना चाहते हों, या केवल आंतरिक शांति पाना चाहते हों — हम आपके योग यात्रा में आपका मार्गदर्शन करने के लिए यहाँ हैं।
              </p>
              <h3>🌿 Why Choose Us?</h3>
              <ul>
                <li><strong>Holistic Approach</strong> — Integrating breath, movement, and mindfulness for complete wellbeing.</li>
                <li><strong>Expert Guidance</strong> — Certified and passionate yoga instructors.</li>
                <li><strong>Inclusive Environment</strong> — Yoga for all ages, body types, and fitness levels.</li>
                <li><strong>Flexible Learning</strong> — Online and in-person classes for your convenience.</li>
              </ul>
              <h3>🌿 क्यों चुनें हमें?</h3>
              <ul>
                <li><strong>समग्र दृष्टिकोण </strong>— पूर्ण स्वास्थ्य के लिए श्वास, गति और माइंडफुलनेस का संयोजन।</li>
                <li><strong>विशेषज्ञ मार्गदर्शन </strong>— प्रमाणित और समर्पित योग प्रशिक्षक।</li>
                <li><strong>समावेशी वातावरण</strong> — सभी आयु, शरीर प्रकार और फिटनेस स्तर के लिए योग।</li>
                <li><strong>लचीला सीखना</strong> — आपकी सुविधा के लिए ऑनलाइन और इन-पर्सन क्लासेस।</li>
              </ul>
              
              <p>Our vision is simple — to help you connect with your inner self, achieve balance, and lead a healthier, happier life. At New Champs Yoga, every breath is a step toward transformation.
              <br/>
              हमारा दृष्टिकोण सरल है — आपको अपने भीतर से जुड़ने में मदद करना, संतुलन प्राप्त करना, और एक स्वस्थ, खुशहाल जीवन जीना। न्यू चैंप्स योग में, हर एक साँस आपके परिवर्तन की दिशा में एक कदम है।
              </p>

              <h3>💫Join us today and begin your journey of self-discovery and wellness.✨</h3>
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
export default CommonAbout;