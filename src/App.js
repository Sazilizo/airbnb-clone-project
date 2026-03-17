import React, {useEffect, useState} from "react"
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Listings from "./Listings";
import { AppRoutes } from "./Routing";
import "./App.css";
import "./buttons.css"
import { useWindowScrollY } from "./useWindowSrollY";
import NavigationMenu from "./NavMenu";
function App() {
  const date = new Date();
  const scrollY = useWindowScrollY();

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
