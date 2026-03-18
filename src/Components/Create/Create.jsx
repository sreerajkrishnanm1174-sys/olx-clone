import React, { Fragment, useContext, useState } from "react";
import "./Create.css";
import Header from "../Header/Header";
import { UserContext } from "../../store/UserContext";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/config";

// Firebase Storage (MODULAR)
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { PostContext } from "../../store/PostContext";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const [productname, setProductname] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [file, setFile] = useState(null);
  const navigate = useNavigate()


  const { user } = useContext(UserContext);
  const { setPost } = useContext(PostContext);
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.readAsDataURL(file); // converts file → base64

      reader.onload = () => {
        resolve(reader.result);
      };

      reader.onerror = (error) => {
        reject(error);
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Select image");
      return;
    }


    try {
      const base64 = await convertToBase64(file);

      const product = {
        name: productname,
        category,
        price,
        imageUrl: base64,
        userId: user?.uid,
        createdAt: new Date(),
      };

      // Save locally (multiple)
      // const existing = JSON.parse(localStorage.getItem("products")) || [];
      // existing.push(product);
      // localStorage.setItem("products", JSON.stringify(existing));

      // Save to Firestore
      await addDoc(collection(db, "products"), product);

      navigate('/')

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Fragment>
      <Header />
      <div className="centerDiv">
        <form onSubmit={handleSubmit}>
          <label>Name :</label>
          <input
            className="input"
            type="text"
            value={productname}
            placeholder="PRODUCT NAME"
            onChange={(e) => setProductname(e.target.value)}
          />

          <label>Category :</label>
          <input
            className="input"
            type="text"
            value={category}
            placeholder="Category"
            onChange={(e) => setCategory(e.target.value)}
          />

          <label>Price :</label>
          <input
            className="input"
            type="number"
            value={price}
            placeholder="Price"
            onChange={(e) => setPrice(e.target.value)}
          />

          <br />

          <img
            alt="Preview"
            width="200"
            height="200"
            src={file ? URL.createObjectURL(file) : ""}
          />

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button type="submit" className="uploadBtn">
            Upload and Submit
          </button>
        </form>
      </div>
    </Fragment>
  );
};

export default Create;