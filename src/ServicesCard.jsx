import React from "react";
import { NavLink } from "react-bootstrap";

const ServicesCard = (props) => {
  return (
    <>
        <div className="col-md-4 col-10 mx-auto">
            <div className="card">
                <img src={props.imgsrc} className="card-img-top" alt="..." />
                <div className="card-body">
                     <h5 className="card-title">{props.title} </h5>
                     <p className="card-text">{props.content}</p>
                    
                    <NavLink to="" className="btn btn-primary">
                        Go Somewhere
                    </NavLink>
                </div>
            </div>
        </div>
    </>
  )
}
export default ServicesCard;