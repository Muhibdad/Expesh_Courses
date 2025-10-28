import Head from "next/head";
import Link from "next/link";
import React from "react";
import { Card as ReactCARD, CardGroup } from 'react-bootstrap'
import { data } from "../../../lib/data";
import TopicCard from "../../../components/Home/TopicCard";

const Topics = () => {

    return (
        <>
        <Head>
            <title>Expesh - Programming Topics</title>
        </Head>
        <div className="container py-5 rounded text-light programingContainer">
            <div className="row py-3">
                <h1 className="d-none d-lg-block text-custom-col" style={{fontSize: "60px", fontWeight: "600"}}>Explore Programming Topics</h1>
                <h1 className="d-lg-none d-block text-custom-col" style={{fontSize: "40px", fontWeight: "1000"}}>Explore Programming Topics</h1>
            </div>

            

            <div className="row pb-4 justify-content-center ">
                <TopicCard title="roadmap" classTop={`col-12 col-md-6 col-lg-4 p-1`} desc="Ultimate Roadmap to become a Full Stack Blockchain Developer" img={"https://framerusercontent.com/images/SJfYKNAWkftP9olNf89TSrtjkg.jpg?scale-down-to=2048"} key={'roadmap '} />
                {data.map((topic, index) => (
                    <TopicCard index={index} classTop={`col-12 col-md-6 col-lg-4 p-1`} key={topic?.title + (Math.random() + index+3)} img={topic.img} title={topic.title} desc={topic.desc} topic={topic} />
                ))}

            </div>
        </div>
        </>
    );
};


export default Topics