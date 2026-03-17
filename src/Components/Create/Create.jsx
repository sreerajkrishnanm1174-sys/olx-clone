import React, { Fragment, useContext, useState } from "react";
import "./Create.css";
import Header from "../Header/Header";
import { getAuth } from "firebase/auth";
import { UserContext } from "../../store/UserContext";
import { addDoc, collection, doc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

const Create = () => {
  const [produtname, setProductname] = useState();
  const [category, setCategory] = useState();
  const [price, setPrice] = useState();
  const [file, setFile] = useState();
  const [progress, setProgress] = useState(0);

  const { user } = useContext(UserContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a file!");
      return;
    }

    try {
      // 1. Upload file to Firebase Storage
      const storageRef = ref(Storage, `products/${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const prog = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setProgress(prog);
        },
        (error) => {
          console.error("File upload error:", error);
        },
        async () => {
          // 2. Get download URL after upload
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);

          // 3. Save product data to Firestore
          await addDoc(collection(db, "products"), {
            user_id: user.uid,
            name: productName,
            category: category,
            price: price,
            fileURL: downloadURL,
            createdAt: serverTimestamp(),
          });

          alert("Product added successfully!");
          setProgress(0);
          setProductName("");
          setCategory("");
          setPrice("");
          setFile(null);
        },
      );
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  return (
    <Fragment>
      <Header />
      <card>
        <div className="centerDiv">
          <form onSubmit={handleSubmit}>
            <label htmlFor="fname">Name</label>
            <br />
            <input
              className="input"
              type="text"
              id="fname"
              name="Name"
              value={produtname}
              placeholder="PRODUCT NAME"
              onChange={(e) => {
                setProductname(e.target.value);
              }}
            />
            <br />
            <label htmlFor="fname">Category</label>
            <br />
            <input
              className="input"
              type="text"
              id="fname"
              name="category"
              placeholder="Category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
              }}
            />
            <br />
            <label htmlFor="fname">Price</label>
            <br />
            <input
              className="input"
              type="number"
              id="fname"
              placeholder="Price"
              name="Price"
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
              }}
            />
            <br />
          </form>
          <br />
          <img alt="Posts" width="200px" height="200px" src=""></img>
          <form>
            <br />
            <input
              type="file"
              onChange={(e) => {
                setPrice(e.target.files[0]);
              }}
              required
            />
            <br />
            <button className="uploadBtn">upload and Submit</button>
            <p>Upload Progress: {Math.round(progress)}%</p>
          </form>
        </div>
      </card>
    </Fragment>
  );
};

export default Create;
