import React, { useContext } from 'react';

import Logo from '../../olx-logo.png';
import './Signup.css';
import { FirebaseContext } from '../../store/FirebaseContext';
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../../firebase/config";
import { NavLink, useNavigate } from "react-router-dom";



export default function Signup() {
  const navigate =useNavigate()
  const [username, setUsername] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [password, setPassword] = React.useState('');
  const {app} =useContext(FirebaseContext)

  const handelsubmit = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,

      );

      const user = userCredential.user;

      await sendEmailVerification(user);

      alert("Verification email sent! Please check your inbox.");

      navigate("/verify-email");

       // ✅ SET DISPLAY NAME HERE
      await updateProfile(user, {
        displayName: username,
      });

      await setDoc(doc(db, "users", user.uid), {  
        id: user.uid,
        email: user.email,
        username: username,
        phone: phone,
        createdAt: serverTimestamp()
      });


      console.log("User created and stored in Firestore");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        alert("User already exists with this email");
        navigate("/login");

      } else {
        alert(error.message);
      }
    }
  };
  return (
    <div>
      <div className="signupParentDiv">
        <img width="200px" height="200px" src={Logo}></img>
        <form onSubmit={handelsubmit}>
          <label htmlFor="fname">Username</label>
          <br />
          <input
            className="input"
            type="text"
            id="fname"
            name="name"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
          />
          <br />
          <label htmlFor="fname">Email</label>
          <br />
          <input
            className="input"
            type="email"
            id="fname"
            name="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />
          <br />
          <label htmlFor="lname">Phone</label>
          <br />
          <input
            className="input"
            type="number"
            id="lname"
            name="phone"
            value={phone}
            onChange={(e)=>setPhone(e.target.value)}
          />
          <br />
          <label htmlFor="lname">Password</label>
          <br />
          <input
            className="input"
            type="password"
            id="lname"
            name="password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />
          <br />
          <br />
          <button>Signup</button>
        </form>
        <NavLink to ="/login">Login</NavLink>

      </div>
    </div>
  );
}
