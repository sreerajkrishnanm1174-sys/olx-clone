import React, { useContext } from "react";

import "./Header.css";
import OlxLogo from "../../assets/OlxLogo";
import Search from "../../assets/Search";
import Arrow from "../../assets/Arrow";
import SellButton from "../../assets/SellButton";
import SellButtonPlus from "../../assets/SellButtonPlus";
import { UserContext } from "../../store/UserContext";
import { useNavigate } from "react-router-dom";
import { FirebaseContext } from "../../store/FirebaseContext";
import { getAuth, signOut } from "firebase/auth";
function Header() {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);
  const { app } = useContext(FirebaseContext);
  const handleLogout = async () => {
    const auth = getAuth(app);

    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };
  // console.log(user);
  return (
    <div className="headerParentDiv">
      <div className="headerChildDiv">
        <div className="brandName">
          <OlxLogo></OlxLogo>
        </div>
        <div className="placeSearch">
          <Search></Search>
          <input type="text" />
          <Arrow></Arrow>
        </div>
        <div className="productSearch">
          <div className="input">
            <input
              type="text"
              placeholder="Find car,mobile phone and more..."
            />
          </div>
          <div className="searchAction">
            <Search color="#ffffff"></Search>
          </div>
        </div>
        <div className="language">
          <span> ENGLISH </span>
          <Arrow></Arrow>
        </div>
        <div className="loginPage ">
          <span>{user ? user.displayName:" "}</span>

          {user ? (
            <button
              className="m-3 btn btn-danger"
              onClick={handleLogout}
            >
              Logout
            </button>
          ) : (
            <button
              className="m-3 btn btn-primary"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          )}
          <hr />
        </div>

        <div className="sellMenu" onClick={()=>{navigate("/sell")}}>
          <SellButton></SellButton>
          <div className="sellMenuContent">
            <SellButtonPlus></SellButtonPlus>
            <span>SELL</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
