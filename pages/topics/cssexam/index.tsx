import React, { useEffect, useState } from "react";
import { BiArrowBack } from 'react-icons/bi'
import { VideoModal } from "../../../components/Topics/VideoModal";
import Loader from "../../../components/Loader";
import Head from "next/head";
import Link from "next/link";
import TopicCard from "../../../components/Home/TopicCard";
import { cssexamtopicscompulsorydata, cssexamtopicsoptionalgroup1data, cssexamtopicsoptionalgroup2data, cssexamtopicsoptionalgroup3data, cssexamtopicsoptionalgroup4data, cssexamtopicsoptionalgroup5data, cssexamtopicsoptionalgroup6data, cssexamtopicsoptionalgroup7data } from "../../../lib/data";

const Topic = (props) => {
    const { title, desc, data, logo, img, channel } = props


    return (
        <>

            <Head>
                <title>CSS Exam Preparation Resources </title>
            </Head>
            {/* <img src={img} style={{height: "100vh", width: "100vw", position: "fixed", top: "0px", opacity: "0.1"}} alt="" /> */}
            {/* <div className="container mt-5 pb-5 rounded text-light">

                <div className="container">
                    <div className="row justify-content-center" style={{ zIndex: '111' }}>
                        <div className="col-12 ">
                            <Link href="/topics" className=" fs-3 text-light p-0 m-0">
                                <BiArrowBack />
                            </Link>
                        </div>
                        <div className="col-12 py-3">
                            <h1 className="d-none d-lg-block text-custom-col" style={{ fontSize: "60px", fontWeight: "600" }}>CSS Exam Preparation Resources</h1>
                            <h1 className="d-lg-none d-block text-custom-col" style={{ fontSize: "40px", fontWeight: "1000" }}>CSS Exam Preparation Resources</h1>
                        </div>

                        <div className="col-12 p-4 rounded ">
                            <h3 className="fw-bold">Working on this page, check back soon</h3>

                        </div>
                    </div>


                </div>

            </div> */}
            <div className="topic_Data mt-5">
                <div className="container">
                    <div className="row justify-content-center" style={{ zIndex: '111' }}>
                        <div className="col-12 ">
                            <Link href="/topics" className=" fs-3 text-light p-0 m-0">
                                <BiArrowBack />
                            </Link>
                        </div>
                        <div className="col-12 py-3">
                            <h1 className="d-none d-lg-block text-custom-col" style={{ fontSize: "50px", fontWeight: "600" }}>CSS Exam Preparation Resources</h1>
                            <h1 className="d-lg-none d-block text-custom-col" style={{ fontSize: "30px", fontWeight: "1000" }}>CSS Exam Preparation Resources</h1>
                        </div>

                        
{/* 
                        <div className="col-12 rounded mt-4">
                            <h1 className="mt-2 fw-bold">
                                CSS Exam Preparation Roadmaps
                            </h1>
                            <p className=" text-secondary">
                                These are CSS Exam Preparation Roadmaps, Choose any of these and start
                            </p>
                            <div className="row mt-4">
                                <div className="col-12">
                                    <button className="btn btn-secondary m-1 p-3"> 6 months preparation Roadmap 🔒 </button>
                                    <button className="btn btn-secondary m-1 p-3"> 1 year preparation Roadmap 🔒 </button>
                                    <button className="btn btn-secondary m-1 p-3"> 2 years preparation Roadmap 🔒 </button>

                                </div>

                            </div>
                        </div> */}

                        <div className="col-12 rounded mt-5">
                            <h2 className="mt-2 fw-bold">6 Compulsory Subjects - 600 marks</h2>
                            <p className="mb-0 text-muted">
                                Compulsory Subjects for CSS Exam Preparation. Choose any of these and start.
                            </p>
                            <div className="row mt-4">

                                {cssexamtopicscompulsorydata.map((topic, index) => (
                                    <div>
                                        <Link href={topic.link} className={` m-1 btn btn-secondary text-start fw-bold p-3`} style={{ fontSize: '15px' }}>
                                            {topic.title}
                                        </Link>
                                    </div>
                                    // <TopicCard
                                    //     // index={index} classTop={`col-12 col-md-6 col-lg-4 p-1`} key={topic?.title + (Math.random() + index + 3)} img={topic.img} title={topic.title} desc={topic.desc} topic={topic} 
                                    //     title={topic.course} desc={topic.desc} link={topic.link} sideTitle="." index="" classTop={`col-12 col-md-4 p-1`} key="Test" img={topic.img}
                                    // />
                                ))}

                            </div>
                        </div>

                        <div className="col-12  rounded mt-4">
                            <h1 className="mt-2 fw-bold">6 Optional - 600 marks</h1>
                            <p className="mb-0 text-secondary">
                                Optional Subjects for CSS Exam Preparation. Choose any of these and start.
                            </p>
                        </div>

                        {groupsData.map((group, index) => (
                            <GroupCard title={group.title} desc={group.desc} data={group.data} key={group.title + (Math.random() + index + 3)} />
                        ))}


                    </div>

                </div>
            </div>
        </>
    );
};

export default Topic

const groupsData = [
    {
        title: "Group I",
        desc: "Group I Optional Subjects for CSS Exam Preparation. Choose any of these and start.",
        data: cssexamtopicsoptionalgroup1data
    },
    {
        title: "Group II",
        desc: "Group II Optional Subjects for CSS Exam Preparation. Choose any of these and start.",
        data: cssexamtopicsoptionalgroup2data
    },
    {
        title: "Group III",
        desc: "Group III Optional Subjects for CSS Exam Preparation. Choose any of these and start.",
        data: cssexamtopicsoptionalgroup3data
    },
    {
        title: "Group IV",
        desc: "Group IV Optional Subjects for CSS Exam Preparation. Choose any of these and start.",
        data: cssexamtopicsoptionalgroup4data
    },
    {
        title: "Group V",
        desc: "Group V Optional Subjects for CSS Exam Preparation. Choose any of these and start.",
        data: cssexamtopicsoptionalgroup5data
    },
    {
        title: "Group VI",
        desc: "Group VI Optional Subjects for CSS Exam Preparation. Choose any of these and start.",
        data: cssexamtopicsoptionalgroup6data
    },
    {
        title: "Group VII",
        desc: "Group VII Optional Subjects for CSS Exam Preparation. Choose any of these and start.",
        data: cssexamtopicsoptionalgroup7data
    },

]

const GroupCard = ({ title, desc, data, key }) => {
    return (
        <div key={key} className="col-12 p-4 rounded ">
            <h3 className="mt-2 fw-bold">{title}</h3>
            <p className="mb-0 text-secondary">
                {desc}
            </p>
            <div className="row mt-2">
                {data.map((topic, index) => (
                    <div>
                        <Link href={topic.link} className={` m-1 btn btn-secondary text-start fw-bold p-3`} style={{ fontSize: '15px' }}>
                            {topic.title}
                        </Link>
                    </div>
                    // <TopicCard
                    //     title={topic.course} desc={topic.desc} link={topic.link} sideTitle="." index="" classTop={`col-12 col-md-4 p-1`} key="Test" img={topic.img}
                    // />
                ))}

            </div>
        </div>
    );
}