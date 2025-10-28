import React, { useEffect, useState } from "react";
import { BiArrowBack } from 'react-icons/bi'
import { VideoModal } from "../../../components/Topics/VideoModal";
import { data } from "../../../lib/data";
import Loader from "../../../components/Loader";
import Head from "next/head";
import Link from "next/link";
import { useContextAPI } from "../../../lib/contextapi";
import { AiFillHtml5, AiOutlineBlock } from 'react-icons/ai'
import { DiCss3 } from 'react-icons/di'
import { FaCss3, FaJsSquare, FaReact, FaNodeJs, FaLaravel, FaPython } from 'react-icons/fa'
import { SiSolidity, SiPhp, SiRust } from 'react-icons/si'


export async function getServerSideProps(context) {
    const topicname = context?.query?.topic
    const particilarTopic = data.find(
        (lesson) => lesson.title.toLowerCase() == topicname?.toLowerCase()
    );

    if (!particilarTopic) {
        return {
            notFound: true,
        }
    } else {
        return {
            props: {
                topicname: context?.query?.topic,
                title: particilarTopic.title,
                desc: particilarTopic.desc,
                data: particilarTopic.data,
                logo: "",
                img: particilarTopic.img,
                channel: particilarTopic.channel
            }, // will be passed to the page component as props
        }
    }
}

const getLogo = (title) => {
    if (title.toLowerCase() == "html") {
        return <AiFillHtml5 className="cardIMG html" />
    }
    if (title.toLowerCase() == "css") {
        return <DiCss3 className="cardIMG css" />
    }
    if (title.toLowerCase() == "javascript") {
        return <FaJsSquare className="cardIMG js" />
    }
    if (title.toLowerCase() == "reactjs") {
        return <FaReact className="cardIMG react" />
    }
    if (title.toLowerCase() == "nodejs") {
        return <FaNodeJs className="cardIMG nodejs" />
    }
    if (title.toLowerCase() == "laravel") {
        return <FaLaravel className="cardIMG laravel" />
    }
    if (title.toLowerCase() == "python") {
        return <FaPython className="cardIMG python" />
    }
    if (title.toLowerCase() == "php") {
        return <SiPhp className="cardIMG php" />
    }
    if (title.toLowerCase() == "solidity") {
        return <SiSolidity className="cardIMG solidity" />
    }
    if (title.toLowerCase() == "rust") {
        return <SiRust className="cardIMG rust" />
    }
    return <AiOutlineBlock className="cardIMG" />

}

const Topic = (props) => {
    const { title, desc, data, logo, img, channel } = props
    const [topicData, setTopicData] = useState({ title, desc, data, logo, img });
    const { discordChat, setDiscordChat } = useContextAPI()




    const hideCrade = (crateinstance) => {
        if (!channel) {
            crateinstance.hide()
        }

    }


    const call = async () => {


        if (discordChat) {
            console.log('discordChat exist');
            discordChat.hide()
        }
        if (!channel) return
        let result = await import('@widgetbot/crate')
        const Crate = await result.cdn();

        const myCrate = new Crate({
            server: '1057627080524845066',
            channel: channel
        })
        setDiscordChat(myCrate)
        // myCrate.notify()
    }

    useEffect(() => {
        window.scrollTo(0, 0);

        call()


    }, []);

    if (!topicData) {
        return <Loader />
    }

    let titlestring = `Expesh - ${props.topicname}`
    return (
        <>

            <Head>
                <title>{titlestring}</title>
            </Head>
            {/* <img src={img} style={{height: "100vh", width: "100vw", position: "fixed", top: "0px", opacity: "0.1"}} alt="" /> */}


            <div className="topic_Data pb-5">
                <div>
                    {getLogo(topicData.title.toLowerCase())}
                    {/* <AiFillHtml5 className="cardIMG html" /> */}
                </div>
                <div className="container  roboto-thin">
                    <div className="row justify-content-center"
                        style={{ zIndex: '111' }}>
                        <div className="py-3">
                            <Link href="/topics/programming" className=" fs-3 text-light p-0 m-0">
                                <BiArrowBack />
                            </Link>
                        </div>
                        <div className="col-12">
                            <h2 className="fw-bold fs-1">{topicData.title && topicData.title.toUpperCase()}</h2>
                            <p className="mb-3 ">{topicData.desc}</p>
                        </div>

                        {/* {(topicData.title.toUpperCase() == "HTML" || topicData.title.toUpperCase() == "CSS" || topicData.title.toUpperCase() == "JAVASCRIPT") &&
                        <div className="col-12  gradient-color7 p-4 rounded">
                                <h3 className="mt-2 mb-0">Podcast</h3>
                                <p className="mb-0">
                                    This podcast will hellp you a bit more: 
                                </p>
                                <hr />
                            <iframe title="HTML - CSS - JS" className="my-2" allowtransparency="true" height="" width="100%" data-name="pb-iframe-player" src="https://www.podbean.com/player-v2/?from=embed&i=ckdiz-100a74f-pb&share=0&download=0&fonts=sans-serif%20Black&skin=1b1b1b&font-color=&rtl=0&logo_link=&btn-skin=3&size=150"></iframe>
                        </div>
                        } */}

                        

                        {/*  tutorials */}
                        {topicData?.data?.tutorials?.length > 0 && (
                            <div className="col-12  gradient-color7 p-4 rounded mt-4">
                                <h3 className="mt-2 fw-bold">Complete Tutorials</h3>
                                <p className="mb-0">
                                    These are Complete Tutorials, Choose any of these and start
                                    Learning.
                                </p>
                                <hr />

                                {topicData.data &&
                                    topicData.data.tutorials.map((tutorial, index) => {
                                        return (
                                            <VideoModal
                                                key={tutorial.title + (Math.random() * index + 55)}
                                                btn="btn btn-resources"
                                                title={`${tutorial.title}`}
                                                shorttitle={`${tutorial.title}`}
                                                link={`${tutorial.link}`}
                                            />
                                        );
                                    })}
                            </div>
                        )}

                        {/* projects */}
                        {topicData?.data?.projects?.length > 0 && (
                            <div className="col-12 gradient-color7 p-4 rounded mt-4">
                                <h3 className="mt-2 fw-bold">Projects</h3>
                                <p className="mb-0">Go by these amazing projects.</p>
                                <hr />

                                {topicData.data &&
                                    topicData.data.projects.map((projects, index) => {
                                        return (
                                            <VideoModal
                                                key={projects.title + (Math.random() * index + 41)}
                                                btn="btn btn-success"
                                                title={`${projects.title}`}
                                                shorttitle={`${projects.title}`}
                                                link={`${projects.link}`}
                                            />
                                        );
                                    })}
                            </div>
                        )}

                        {/*   read these */}
                        {topicData?.data?.articles?.length > 0 && (
                            <div className="col-12 gradient-color7 p-4 rounded mt-4">

                                <h3 className="mt-4 fw-bold">Read These</h3>
                                <p className="mb-3">These are articles taken from some usefull resources.</p>
                                <hr />

                                {topicData.data &&
                                    topicData.data.articles.map((article, index) => {
                                        return (
                                            <>
                                                <button key={article.title + (Math.random() * index + 6)} className="btn btn-danger m-1 p-3"
                                                    onClick={() => window.open(article.link, "_blank")}> {article.title} </button>
                                            </>
                                        );
                                    })}
                            </div>
                        )}

                        {/* cources */}
                        {topicData?.data?.courses?.length > 0 && (
                            <div className="col-12 gradient-color7 p-4 rounded mt-4">
                                <h3 className="mt-4 fw-bold">Courses</h3>
                                <p className="mb-0">Some Courses related to this page.</p>
                                <hr />

                                {topicData.data &&
                                    topicData.data.courses.map((course, index) => {
                                        return (
                                            <>
                                                <button
                                                    key={course.title + (Math.random() * index + 77)}
                                                    className="btn-color2 m-1 p-3"
                                                    onClick={() => window.open(course.link, "_blank")}
                                                >{course.title}
                                                </button>
                                            </>

                                        );
                                    })}
                            </div>
                        )}

                        {topicData?.data?.tutorials?.length == 0 && topicData?.data?.projects?.length == 0 && topicData?.data?.articles?.length == 0 && topicData?.data?.courses?.length == 0 &&
                            <h2 className="text-start fw-bold p-5">Data Will be added soon</h2>
                        }
                    </div>


                    {/* <div className="row bg-dark p-3 rounded">
                        <div className="col-12">
                        <form className="input-group mb-3 bg-light rounded-pill">
                            <input
                            type="text"
                            className="form-control"
                            placeholder="Write your feedback"
                            name="member[email]" id="member_email"
                            style={{border: "0px"}}
                            required
                            />
                            <div className="input-group-append">
                            <button
                                className="btn btn-color3 fw-bold py-2 px-3"
                                type="submit" name="member[subscribe]" 
                            >
                                Submit
                            </button>
                            </div>
                        </form>     
                   </div>
                        <div className="col-12">
                            <div className="row mt-2">
                                <div className="col-1" style={{width: "80px"}}>
                                    <img className="rounded-circle" width={60} src="https://i.imgur.com/Ur43esv.jpg" alt="" />
                                </div>
                                <div className="col">
                                    <div className="row">
                                        <h5 className="fw-bold p-0 m-0 px-2">Lorem, ipsum.</h5>
                                        <p className="p-0 m-0 px-2 text-secondary" style={{fontSize :"14px"}}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repellendus excepturi sunt adipisci nostrum in, delectus pariatur quis eligendi nihil eos dignissimos saepe suscipit, eveniet itaque unde exercitationem! Asperiores, excepturi perspiciatis!</p>
                                    </div>
                                </div>
                            </div>
                            <div className="row mt-2">
                                <div className="col-1" style={{width: "80px"}}>
                                    <img className="rounded-circle" width={60} src="https://i.imgur.com/Ur43esv.jpg" alt="" />
                                </div>
                                <div className="col">
                                    <div className="row">
                                        <h5 className="fw-bold p-0 m-0 px-2">Lorem, ipsum.</h5>
                                        <p className="p-0 m-0 px-2 text-secondary" style={{fontSize :"14px"}}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repellendus excepturi sunt adipisci nostrum in, delectus pariatur quis eligendi nihil eos dignissimos saepe suscipit, eveniet itaque unde exercitationem! Asperiores, excepturi perspiciatis!</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> */}
                </div>
            </div>
        </>
    );
};

export default Topic

