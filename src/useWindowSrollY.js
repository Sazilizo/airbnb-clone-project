import React, {useEffect, useState} from "react";


export const useWindowScrollY =()=>{
    const [scrollY, setScrollY] = useState(window.scrollY);

    useEffect(()=>{
        const handleWindowResize =()=>{
            setScrollY(window.scrollY);
        }
        window.addEventListener("scroll", handleWindowResize);
        return () => window.removeEventListener("scroll", handleWindowResize)
    },[]);

    return scrollY;
}