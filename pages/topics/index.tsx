import Head from "next/head";
import Link from "next/link";
import React from "react";
import { Card as ReactCARD, CardGroup } from 'react-bootstrap'
import { data, topics } from "../../lib/data";
import TopicCard from "../../components/Home/TopicCard";
import Section2 from "../../components/Home/Section2";

const Topics = () => {

    return (
        <>
            <Head>
                <title>Expesh - Programming Topics</title>
            </Head>
            <Section2 />
            {/* <div className="container py-5 rounded text-light">
            <div className="row py-3">
                <h1 className="d-none d-lg-block text-custom-col" style={{fontSize: "60px", fontWeight: "600"}}>Explore Learning Topics</h1>
                <h1 className="d-lg-none d-block text-custom-col" style={{fontSize: "40px", fontWeight: "1000"}}>Explore Learning Topics</h1>
            </div>

            

            <div className="row pb-4  ">
                {topics.map((topic, index) => (
                    <TopicCard link={topic.link} sideTitle="." index={index} classTop={`col-12 col-md-6 p-1`} key={topic?.topicName + (Math.random() + index+3)} img={topic.bgimg}  title={topic.topicName} desc={topic.desc} />
                ))}

            </div>
        </div> */}
        </>
    );
};


export default Topics