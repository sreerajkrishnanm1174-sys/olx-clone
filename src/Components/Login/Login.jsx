import React, { useContext } from "react";

import Logo from "../../olx-logo.png";
import "./Login.css";
import { FirebaseContext } from "../../store/FirebaseContext";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { NavLink, useNavigate } from "react-router-dom";

function Login() {
  const [password, setpassword] = React.useState("");
  const [email, setEmail] = React.useState("");
  const { app } = useContext(FirebaseContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const auth = getAuth();

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );

      const user = userCredential.user;

      // 🔁 Refresh user state
      await user.reload();

      // ❌ Block if not verified
      if (!user.emailVerified) {
        alert("Please verify your email before logging in.");
        return;
      }

      // ✅ Use Firebase Auth data directly
      console.log("User:", user);
      console.log("Username:", user.displayName);
      console.log("Email:", user.email);

      // ✅ Navigate after successful verified login
      navigate("/");
    } catch (error) {
      if (error.code === "auth/user-not-found") {
        alert("User not found");
      } else if (error.code === "auth/wrong-password") {
        alert("Incorrect password");
      } else {
        alert(error.message);
      }
    }
  };
  return (
    <div>
      <div className="loginParentDiv">
        <img width="200px" height="200px" src={Logo}></img>
        <form onSubmit={handleLogin}>
          <label htmlFor="fname">Email</label>
          <br />
          <input
            className="input"
            type="email"
            id="fname"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            onChange={(e) => setpassword(e.target.value)}
          />
          <br />
          <br />
          <button>Login</button>
        </form>
        <NavLink to="/signup">SignUp</NavLink>
      </div>
    </div>
  );
}

export default Login;
