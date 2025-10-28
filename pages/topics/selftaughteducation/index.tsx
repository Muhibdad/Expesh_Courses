import Head from "next/head";
import Link from "next/link";
import React from "react";
import { Card as ReactCARD, CardGroup } from 'react-bootstrap'
import { data, selftaughteducationdata } from "../../../lib/data";
import TopicCard from "../../../components/Home/TopicCard";

const DegreePrograms = () => {

    return (
        <>
            <Head>
                <title>Expesh - Degree Programs</title>
            </Head>
            <div className="container py-5 rounded text-light programingContainer">
                <div className="row py-3">
                    <h1 className="d-none d-lg-block text-custom-col" style={{ fontSize: "60px", fontWeight: "600" }}>Explore Degree Programs</h1>
                    <h1 className="d-lg-none d-block text-custom-col" style={{ fontSize: "40px", fontWeight: "1000" }}>Explore Degree Programs</h1>
                </div>



                <div className="row pb-4 ">
                    {selftaughteducationdata.map((topic, index) => {
                        return (
                            <TopicCard
                                title={topic.course} desc={topic.desc} link={topic.link} sideTitle={topic.title} index="" classTop={`col-12 col-lg-6 p-1`} key="Test" img={topic.img}
                            />
                        )
                    })}

                </div>
            </div>
        </>
    );
};


export default DegreePrograms