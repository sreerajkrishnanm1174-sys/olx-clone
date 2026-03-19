import React, { useContext, useEffect, useState } from "react";
import "./App.css";
import Home from "./Pages/Homepage.jsx";
import SignupPage from "./Pages/SignupPage.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "./Pages/Login.jsx";
import { UserContext } from "./store/UserContext.jsx";
import { FirebaseContext } from "./store/FirebaseContext.jsx";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import CreatePage from "./Pages/Create.jsx";
import ViewPost from "./Pages/ViewPost.jsx";
import { PostProvider } from "./store/PostContext.jsx";
import VerifyEmail from "./Pages/VerifyEmail.jsx";

function App() {
  const { setUser } = useContext(UserContext);
  const { app } = useContext(FirebaseContext);

  useEffect(() => {
    const auth = getAuth(app);

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        console.log("no user");
        setUser(null);
      }
    });

    return () => unsubscribe(); // cleanup
  }, []);

  return (
    <BrowserRouter>
      <PostProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/sell" element={<CreatePage />} />
          <Route path="/view" element={<ViewPost />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
        </Routes>
      </PostProvider>
    </BrowserRouter>
  );
}

export default App;
