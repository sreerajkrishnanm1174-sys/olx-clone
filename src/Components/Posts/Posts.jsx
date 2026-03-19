import React, { useContext, useEffect, useState } from "react";

import Heart from "../../assets/Heart";
import "./Post.css";
import { FirebaseContext } from "../../store/FirebaseContext";
import firebase from "firebase/compat/app";
import { collection, getDocs, snapshotEqual } from "firebase/firestore";
import { db } from "../../firebase/config";
import Productcard from "../card/Productcard";
import { useNavigate } from "react-router-dom";
import { PostContext } from "../../store/PostContext";


function Posts() {
  const { app } = useContext(FirebaseContext);
  const { setPost } = useContext(PostContext);
  const navigate = useNavigate()

  
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const snapshot = await getDocs(collection(db, "products"));

        const allPosts = snapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }));

        setProducts(allPosts);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="postParentDiv">
      <div className="moreView">
        <div className="heading">
          <span>Quick Menu</span>
          <span>View more</span>
        </div>
        <div className="cards">
          {products.map((product) => {
              return (
                <Productcard
                  key={product.id}
                  name={product.name}
                  url={product.imageUrl}
                  cate={product.category}
                  price={product.price}
                  onClick={()=>{
                    setPost(product)
                    navigate('/view')
                  }}
                />
              );
            })}

        </div>
      </div>
      {/* <div className="recommendations">
        <div className="heading">
          <span>Fresh recommendations</span>
        </div>
        <div className="cards">
          <div className="card">
            <div className="favorite">
              <Heart></Heart>
            </div>
            <div className="image">
              <img src="../../../Images/R15V3.jpg" alt="" />
            </div>
            <div className="content">
              <p className="rate">&#x20B9; 250000</p>
              <span className="kilometer">Two Wheeler</span>
              <p className="name"> YAMAHA R15V3</p>
            </div>
            <div className="date">
              <span>10/5/2021</span>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default Posts;
