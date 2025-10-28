import React, { useEffect, useState } from "react";
import { AiFillFacebook, AiFillInstagram } from 'react-icons/ai'
import { FaTwitterSquare, FaInstagramSquare } from 'react-icons/fa'
import { BsGithub, BsYoutube } from 'react-icons/bs'
import { data } from "../../lib/data";
import Link from "next/link";
import { Button, Card } from "react-bootstrap";
import TopicCard from "../Home/TopicCard";
import { Card as ReactCARD, CardGroup } from 'react-bootstrap'


export const Roadmap = () => {
  const [html, setHtml] = useState(data.find((html) => html.title.toUpperCase() == "HTML"));
  const [css, setCSS] = useState(data.find((css) => css.title.toUpperCase() == "CSS"));
  const [javascript, setjavascript] = useState(data.find((js) => js.title.toUpperCase() == "JAVASCRIPT"));
  const [reactjs, setreactjs] = useState(data.find((react) => react.title.toUpperCase() == "REACTJS"));
  const [blockchain, setBlockchain] = useState(data.find((blockchain) => blockchain.title.toUpperCase() == "BLOCKCHAIN"));
  const [solidity, setsolidity] = useState(data.find((title) => title.title.toUpperCase() == "SOLIDITY"));



  const [roadmap, setRoadmap] = useState([]);


  useEffect(() => {
    let arr = []
    data.map(item => {
      if (("HTML") == item.title.toUpperCase()) {
        arr.push({ ...item, step: 1 })
      }
      if (("CSS") == item.title.toUpperCase()) {
        arr.push({ ...item, step: 2 })
      }
      if (("JAVASCRIPT") == item.title.toUpperCase()) {
        arr.push({ ...item, step: 3 })
      }
      if (("REACTJS") == item.title.toUpperCase()) {
        arr.push({ ...item, step: 4 })
      }
      if (("BLOCKCHAIN") == item.title.toUpperCase()) {
        arr.push({ ...item, step: 5 })
      }
      if (("SOLIDITY") == item.title.toUpperCase()) {
        arr.push({ ...item, step: 6 })
      }
    })
    setRoadmap(arr);
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="text-dark">

      <div className="container">
        <div className="row text-center article justify-content-center">
          <div className="col-10">
            <h1 className="Artle_title ">
              {" "}
              Ultimate Roadmap to become a Full Stack Blockchain Developer{" "}
            </h1>
          </div>
        </div>
      </div>

      <div className="container">
        {!roadmap && <span className="text-light">Loading...</span>}
        {/* {roadmap?.map((item, index) => {
          const { title, desc, img, step } = item
          return (
            <div key={title + Math.random() * 50} className="row justify-content-center">
              <div className="col-md-10 py-2">
                <Card className="text-white topics  border-dark">
                  <h1 style={{ position: "absolute", fontSize: "200px", right: "30px", top: "0px", opacity: "0.15" }} className="text-warning">{step}</h1>
                  <Card.Img className='h-100' style={{ opacity: "0.2" }} src={img} alt="Card image" />
                  <Card.ImgOverlay className="mb-4">
                    <Card.Title className={` fs-3  ${index % 0 == 0 && 'topiccardheading'}  p-1`} >{title.toUpperCase()}</Card.Title>
                    <Card.Text style={{ color: 'white' }}>{desc?.slice(0, 200)}.. read more</Card.Text>
                    <Link href={`/topic/${title.toLowerCase()}`}>
                      <Button className="cutout ">Start Learning</Button>
                    </Link>
                  </Card.ImgOverlay>
                </Card>

              </div>
            </div>
          )
        })} */}
        <div className="row justify-content-center ">

         
          {/* {data.map((topic, index) => (
            <TopicCard index={index} key={topic?.title + (Math.random() + index + 60)} img={topic.img} title={topic.title} desc={`${topic.desc}`} classTop={`col-md-9 py-2`} />
          ))} */}
          {roadmap.map((topic, index) => (
            
          <Link key={topic?.title + (Math.random() + index + 60)} href={topic?.title == "roadmap" ? "/roadmap" : `/topics/programming/${topic?.title.toLowerCase()}`} className={`col-md-9 py-2`}>
            <ReactCARD className="text-white topics  border-dark">
              <h1 style={{ position: "absolute", fontSize: "200px", right: "30px", bottom: "0px", opacity: "0.2", fontWeight: "1000" }} className="text-warning">{index+1}</h1>
              <ReactCARD.Img className='h-100' style={{ opacity: "0.2" }} src={topic?.img} alt="" />
              <ReactCARD.ImgOverlay >
                <ReactCARD.Title className={`"fw-bold fs-3`} >{topic?.title.toUpperCase()}</ReactCARD.Title>
                <ReactCARD.Text style={{ color: 'white' }}>{topic?.desc?.slice(0, 200)}.. read more</ReactCARD.Text>
              </ReactCARD.ImgOverlay>
            </ReactCARD>
          </Link>
          
          ))}

        </div>
      </div>

    </div>
  );
};