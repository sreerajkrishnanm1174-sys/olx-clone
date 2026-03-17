import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FirebaseContext } from "./store/FirebaseContext.jsx";
import { app } from "./firebase/config.js";
import { UserProvider } from "./store/UserContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <FirebaseContext.Provider value={{app}}>
      <UserProvider>
        <App />
      </UserProvider>
    </FirebaseContext.Provider>
    
  </React.StrictMode>
);