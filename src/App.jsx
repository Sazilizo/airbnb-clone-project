import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import { AppRoutes } from "./Routing";
import "./App.css";
import "./buttons.css";
function App() {
  const date = new Date();

  return (
    <div className="App" style={{position:"relative"}}>
      <Header/>
      <main>
        <AppRoutes/>
        <Outlet/>
      </main>
      <footer style={{position:"sticky", bottom:"0", backgroundColor:"grey", padding:"20px"}}>
        <p>No Copy Rights Owned: intended for Demo purposes {date.getFullYear()}</p>
      </footer>
    </div>
  );

}

export default App;
