import React from 'react'
import { useEffect } from 'react'
import { useFetcher, useLocation } from 'react-router-dom'

export default function ScroolTop() {
    const {pathname}= useLocation();

    useEffect(()=>{
        window.scrollTo({
            top:0 ,
            left:0,
            behavior : "instant"

        });
    },[pathname]);
  return null;
}
