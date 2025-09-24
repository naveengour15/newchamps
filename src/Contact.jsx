import React, { useState } from "react";

import srcImg from "./assets/yoga-logo.png";
function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    // Here you can send data to your backend or API
    alert("Thank you for contacting us!");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };
  return (
    <>
    
    <div className="container-fluid mb-5 mt-10">
      <div className="row">
      <h1>Contact Us</h1>

        <div className="col-md-6 mx-auto">
          <div className="row">
            <div className="container">
          
              <form className="card p-4 shadow-sm" onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                

                <div className="mb-3">
                  <label className="form-label">Phone</label>
                  <input
                    type="number"
                    name="phone"
                    className="form-control"
                    placeholder="Enter your phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    className="form-control"
                    rows="4"
                    placeholder="Enter your message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-6 mx-auto">
          <div className="row">
            <div className="container">
              <p><strong>Mail</strong>: newchamps15@gmail.com </p>
              <p><strong>Phone No.</strong>: +917097341395, +916263853142 </p>
              <p><strong>Address</strong>: 92, Singapore Radhakunj, Bijjukhedhi, Indore 453771 </p>
                <img src={srcImg}  className="img-fluid animated" style={{height: "380px"}} alt="home img" />
             
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

export default Contact;