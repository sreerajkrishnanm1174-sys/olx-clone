import React, { useContext } from 'react';

import './View.css';
import { PostContext } from '../../store/PostContext';
function View() {
  const {post} = useContext(PostContext)
  console.log(post)
  return (
    <div className="viewParentDiv">
      <div className="imageShowDiv">
        <img
          src={post.imageUrl}
          alt=""
        />
      </div>
      <div className="rightSection">
        <div className="productDetails">
          <p>&#x20B9; {post.price} </p>
          <span>{post.name}</span>
          <p>{post.category}</p>
          {/* <span>Tue May 04 2021</span> */}
        </div>
        {/* <div className="contactDetails">
          <p>Seller details</p>
          <p>No name</p>
          <p>1234567890</p>
        </div> */}
      </div>
    </div>
  );
}
export default View;
