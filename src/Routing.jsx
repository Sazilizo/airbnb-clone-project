import React from "react";
import {Routes,Route} from "react-router-dom";
import Listings from "./Listings";
import { Listing } from "./Listing";
import Property from "./Property";
export const AppRoutes =()=>{
    return(
        <Routes>
            <Route path="/" element={<Listings/>}></Route>
            <Route path="/properties/listings/:id" element={<Property/>}></Route>
        </Routes>
    )
}