import React from 'react'
import { FiSend } from "react-icons/fi";
import Link from 'next/link';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export const Section1 = () => {


  let settings = {
    infinite: true,
    speed: 500,
    autoplay: true,
    arrows: false,
  };

    return (
        <div className="home__section1 py-lg-5">
        <div className="container py-5 ">
          <div className="row text-center d-flex align-items-center justify-content-center" style={{minHeight: '50vh'}}>
            <div className="col-12  text-center text-lg-start  ">
            <h1 className=" text-center d-none d-lg-block " style={{fontSize: "90px"}}>
              Premier Study Resources
              </h1>
          
              <h1 className=" text-center d-lg-none d-block " style={{fontSize: "50px", }}>
              Premier Study Resources
              </h1>
              <div className='px-md-5'>
                <p className="fs-5 px-md-5  text-center roboto-thin ">
                Explore a vast array of resources meticulously gathered from across the internet, including expert articles, educational videos, and interactive courses, all in one place.
                </p>

              </div>

              <div className="justify-content-center text-center">
                <Link href="/topics"
                  className="btn cutout my-1 btn-color1 fw-bold py-2 mx-2 px-4"
                  
                >
                  <img src="/imgs/logo.png" width={35} alt="" />
                  <span className='px-1'>Start Learning - Its Free</span>
                  
                </Link>
                <br />
              </div>
            </div>
          </div>
        </div>

      </div>
    )
}
