import React from "react";
import "../Posts/Post.css";
import Heart from "../../assets/Heart";

function Productcard({price,cate,url,name,date,onClick}) {
  return (
      <div className="card" onClick={onClick}>
        <div className="favorite">
          <Heart></Heart>
        </div>
        <div className="image">
          <img src={url} alt="" />
        </div>
        <div className="content">
          <p className="rate">&#x20B9;{price}</p>
          <span className="kilometer">{cate}</span>
          <p className="name"> {name}</p>
        </div>
        <div className="date">
          <span>{date}</span>
        </div>
      </div>
  );
}

export default Productcard;
