import React from "react";
import Card from "./ServicesCard";
import Sdata from "./Sdata";
function Services() {
  return (
    <>
        <div className="container-fluid mb-5  mt-10">
          <div className="row">
          <h1>Our Services</h1>
            <div className="col-10- mx-auto">
              <div className="row gy-4">
                {
                  Sdata.map((val, ind) => {
                    return <Card 
                      imgsrc={val.imgsrc}
                      title={val.title}
                      content={val.content}
                    />
                  })
                }
              </div>
            </div>
          </div>
        </div>
    </>
  );
}

export default Services;