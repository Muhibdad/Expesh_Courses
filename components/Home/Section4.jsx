import React from 'react'
import { FiSend } from "react-icons/fi";
import { VscFeedback } from "react-icons/vsc";
import { SiFuturelearn } from "react-icons/si";
import { RiFindReplaceLine } from "react-icons/ri";

const img1 = 'https://github.com/amazingfarooqq/nft-minting-website/blob/master/src/imgs/section2imgs/1.png?raw=true';
const img2 = 'https://github.com/amazingfarooqq/nft-minting-website/blob/master/src/imgs/section2imgs/2.png?raw=true';
const img3 = 'https://github.com/amazingfarooqq/nft-minting-website/blob/master/src/imgs/section2imgs/3.png?raw=true';
const img4 = 'https://github.com/amazingfarooqq/nft-minting-website/blob/master/src/imgs/section2imgs/4.png?raw=true';


const obj = [
  {
    id: 1,
    title: "Browse from topics",
    desc: "Discover your next coding adventure! Browse our comprehensive list of programming languages, and find the perfect fit for your project or interests. Whether you're a seasoned developer or just starting out, our curated selection has got you covered. Select your language of choice and start coding today!",
    img: <RiFindReplaceLine />
  },
  {
    id: 2,
    title: "Start Learning",
    desc: "You've found the perfect resource! Now, dive in and learn at your own pace. Explore the videos, courses, and blog posts that resonate with you, and absorb the knowledge that will help you achieve your goals. Take your time, and enjoy the journey of learning!",
    img: <SiFuturelearn />
  },
  {
    id: 3,
    title: "Give feedback",
    desc: "We value your thoughts! Please take a moment to share your feedback on our performance. Let us know what you like about Expesh and what we can improve on. Your input will help us to better serve you in the future. ( on progress ) ",
    img: <VscFeedback />
  },
]
export const Section4 = () => {
    return (
        <div className="container my-5">
        <section id="steps">
          <div className="text-center mb-5">
            <span>STEPS</span>
            <h2 className="display-4 text-custom-color1" style={{fontWeight: "1000"}}>
              How to get started?
            </h2>
          </div>
          <div className="row">
            {obj?.map(item => {
              return (
                <div key={item.title} className="col-md-4 ">
                <div className="position-relative my-3">
                  <div
                    className="mx-auto position-relative fs-1 text-custom-color1"
                    style={{
                      width: 60,
                      height: 60,
                      top: "-15px",
                      fontWeight: "1000"
                    }}
                  >
                    {item.img}
                  </div>
                  <div className="px-3 text-center pb-3">
                    <h4 className='fs-4'>{item.title}</h4>
                    <p className="my-3 " >{item.desc}</p>
                  </div>
                </div>
              </div>
              )
            })}
          
           
          </div>
        </section>
      </div>
      
    )
}