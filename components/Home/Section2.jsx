import Link from "next/link";
import React from "react";
import { Card as ReactCARD, CardGroup } from 'react-bootstrap'
import { data, topics } from "../../lib/data";
import TopicCard from "./TopicCard";

const Section2 = () => {

    return (
        <>
            <svg id="Curve" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1924 212.552"><path id="curve01" d="M-23.685,359.406S93.525,419.436,253.5,371.375s273.577,1.033,273.577,1.033,113.49,37.939,226.2-3.355,263.749-5.5,290.141,3.355,177.158,52.609,265.227,5.262,191.943-46.8,304.094,6.182,276.982-24.446,276.982-24.446v134.43h-1924V354.945Z" transform="translate(34.287 -281.283)" fill="rgb(0, 1, 40)"></path><path id="curve02" d="M-2.111,728.749s89.218-48.068,157.482-21.806c72.236,31.039,61.34,53.552,173.542,79.815S454.9,706.923,579.664,706.923s111.41,72.894,213.965,90.951,132.6-53.569,199.093-69.125,137.826-4.511,222.382,54.054,213.326,14.629,251.445-6.7,135.343-73.064,245.343-54.288,210,76.058,210,76.058V911.5h-1924Z" transform="translate(2.111 -698.949)" fill="rgb(0, 10, 1)" opacity=".3"></path><path id="curve03" d="M2055.179,850.019v149.1h-1924v-189.1h0c.91-.286,75.2,66.583,191.974,82.357s98.2-77.359,230-82.357,144.632,77.663,267.9,73.383,142.695-95.3,246.795-89.867,140.081,75,245.748,78.165,103.959-84.817,189.279-85.131c127.354-.563,114.822,75.533,200.279,75.544s105.741-66.281,195.854-68.578S2055.179,850.019,2055.179,850.019Z" transform="translate(-131.179 -786.567)" fill="#000" opacity="1"></path></svg>
            <div className="container-fluid py-4" style={{ background: "rgba(0,0,0,1)" }}>

                <div className="container  rounded text-light ">
                    <div className="row py-3">
                        <h1 className="d-none d-lg-block text-custom-col" style={{ fontSize: "60px", fontWeight: "600" }}>Explore learning Topics</h1>
                        <h1 className="d-lg-none d-block text-custom-col" style={{ fontSize: "40px", fontWeight: "1000" }}>Explore learning Topics</h1>
                    </div>

                    <div className="row">
                        {topics.map(item => {
                            return (
                                <TopicCard title={item.topicName} sideTitle="." link={item.link} classTop={`col-12 col-md-6 p-1`} img={item.bgimg} desc={item.desc} key={'roadmap2313'} />

                            )
                        })}
                    </div>
                    {/* <div className="row pb-4 justify-content-center ">

                        <TopicCard title="roadmap" classTop={`col-12 col-md-6 p-1`} desc="Ultimate Roadmap to become a Full Stack Blockchain Developer" img={"/imgs/topicImgs/7.webp"} key={'roadmap2313'} />
                        {data.map((topic, index) => (
                            <TopicCard index={index} classTop={`col-12 col-md-6 p-1`} key={topic?.title + (Math.random() + index + 60)} img={topic.img} title={topic.title} desc={`${topic.desc}`} />
                        ))}

                    </div> */}


                </div>
            </div>
        </>
    );
};


export default Section2