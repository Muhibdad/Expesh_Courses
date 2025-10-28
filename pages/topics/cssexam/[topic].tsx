import React, { useEffect, useState } from "react";
import { BiArrowBack } from 'react-icons/bi'
import { VideoModal } from "../../../components/Topics/VideoModal";
import { cssexamtopicscompulsorydata, cssexamtopicsoptionalgroup1data, cssexamtopicsoptionalgroup2data, cssexamtopicsoptionalgroup3data, cssexamtopicsoptionalgroup4data, cssexamtopicsoptionalgroup5data, cssexamtopicsoptionalgroup6data, cssexamtopicsoptionalgroup7data } from "../../../lib/data";
import Loader from "../../../components/Loader";
import Head from "next/head";
import Link from "next/link";
import { useContextAPI } from "../../../lib/contextapi";
import { PictureModal } from "../../../components/PictureModal";


export async function getServerSideProps(context) {
    const topicname = context?.query?.topic

    const array = [
        // compulsory
        { topic: "ENGESSAY", group: "compulsory" },
        { topic: "ENGPRECIS", group: "compulsory" },
        { topic: "GSA", group: "compulsory" },
        { topic: "CURRAF", group: "compulsory" },
        { topic: "PKAFFAIRS", group: "compulsory" },
        { topic: "ISLAMIC", group: "compulsory" },

        // group-I
        { topic: "ACCT&AUD", group: "Group-I" },
        { topic: "ECON", group: "Group-I" },
        { topic: "COMPSCI", group: "Group-I" },

        // Group-2
        { topic: "PHYS", group: "Group-II" },
        { topic: "CHEM", group: "Group-II" },
        { topic: "APPMATH", group: "Group-II" },

        // Group-3
        { topic: "BUSADM", group: "Group-III" },
        { topic: "PUBADM", group: "Group-III" },
        { topic: "GOV&PUBPOL", group: "Group-III" },

        // Group-4
        { topic: "HPKIN", group: "Group-IV" },
        { topic: "ISHIST&CUL", group: "Group-IV" },
        { topic: "BRITHIST", group: "Group-IV" },

        // Group-5
        { topic: "GNDRSTUD", group: "Group-V" },
        { topic: "ENVSCI", group: "Group-V" },
        { topic: "AGRI&FOR", group: "Group-V" },

        // Group-6
        { topic: "LAW", group: "Group-VI" },
        { topic: "CONSTLAW", group: "Group-VI" },
        { topic: "INTLAW", group: "Group-VI" },

        // Group-7
        { topic: "JRNLSM&MC", group: "Group-VII" },
        { topic: "PSYCH", group: "Group-VII" },
        { topic: "GEO", group: "Group-VII" },


    ]

    const item = array.find(item => item.topic == topicname)

    if (!item) {
        return {
            notFound: true,
        }
    }

    const findTopic = (data, tn) => {
        let particilarTopic = {}
        particilarTopic = data.find(
            (lesson: any) => lesson.courseCode.toLowerCase() == tn?.toLowerCase()
        );

        return particilarTopic
    }

    let particilarTopic: any = {}
    if (item?.group == "compulsory") {
        particilarTopic = findTopic(cssexamtopicscompulsorydata, topicname)
    }
    if (item?.group == "Group-I") {
        particilarTopic = findTopic(cssexamtopicsoptionalgroup1data, topicname)
    }
    if (item?.group == "Group-II") {
        particilarTopic = findTopic(cssexamtopicsoptionalgroup2data, topicname)
    }
    if (item?.group == "Group-III") {
        particilarTopic = findTopic(cssexamtopicsoptionalgroup3data, topicname)
    }
    if (item?.group == "Group-IV") {
        particilarTopic = findTopic(cssexamtopicsoptionalgroup4data, topicname)
    }
    if (item?.group == "Group-V") {
        particilarTopic = findTopic(cssexamtopicsoptionalgroup5data, topicname)
    }
    if (item?.group == "Group-VI") {
        particilarTopic = findTopic(cssexamtopicsoptionalgroup6data, topicname)
    }
    if (item?.group == "Group-VII") {
        particilarTopic = findTopic(cssexamtopicsoptionalgroup7data, topicname)
    }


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
                channel: particilarTopic.channel,
                course: particilarTopic.course
            }, // will be passed to the page component as props
        }
    }
}

const Topic = (props) => {
    const { title, desc, data, logo, img, channel, course, suggestedReading } = props
    const topicData =props
    // const [topicData, setTopicData] = useState({ title, desc, data, logo, img });
    const { discordChat, setDiscordChat } = useContextAPI()



    const call = async () => {

        try {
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
        } catch (error) {
            console.log({ error });
        }

    }

    // useEffect(() => {
    //     window.scrollTo(0, 0);

    //     call()


    // }, []);

    if (!topicData) {
        return <Loader />
    }

    let titlestring = `Expesh - ${props.course}`
    return (
        <>

            <Head>
                <title>{titlestring}</title>
            </Head>
            {/* <img src={img} style={{height: "100vh", width: "100vw", position: "fixed", top: "0px", opacity: "0.1"}} alt="" /> */}

            <div className="topic_Data pb-5 roboto-thin">

                {topicData.logo}
                <div className="container">
                    <div className="row justify-content-center"
                        style={{ zIndex: '111' }}>
                        <div className="py-3">
                            <Link href="/topics/cssexam" className=" fs-3 text-light p-0 m-0">
                                <BiArrowBack />
                            </Link>
                        </div>
                        <div className="col-12">
                            <h2 className="fw-bold fs-1">{topicData.title && topicData.title.toUpperCase()}</h2>
                            <p className="mb-3 ">{topicData.desc}</p>
                        </div>



                        {topicData?.data?.lectures?.length > 0 && (
                            <div className="col-12  gradient-color7 p-4 rounded mt-4">
                                <h3 className="mt-2 fw-bold">Lectures</h3>
                                <p className="mb-0">
                                    These are the lectures, You can watch these lectures by clicking on
                                    the button.
                                </p>
                                <hr />

                                {topicData.data &&
                                    topicData.data.lectures.map((tutorial, index) => {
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

                        {topicData?.data?.pastpapers?.length > 0 && (
                            <div className="col-12 gradient-color7 p-4 rounded mt-4">

                                <h3 className="mt-1 fw-bold">Past papers</h3>
                                <p className="mb-3">
                                    These are the past papers, You can download these papers by
                                    clicking on the button.
                                </p>
                                <hr />

                                {topicData.data &&
                                    topicData.data.pastpapers.map((pp, index) => {
                                        console.log("pp.links", pp.links);

                                        return (
                                            <>

                                                <PictureModal
                                                    key={pp.title + (Math.random() * index + 55)}
                                                    btn="btn btn-success"
                                                    title={`${pp.title}`}
                                                    shorttitle={`${pp.title}`}
                                                    links={pp.links}
                                                />

                                                {/* <button key={pp.title + (Math.random() * index + 6)} className="btn btn-danger m-1 p-3"
                                                    onClick={() => window.open(pp.link, "_blank")}> {pp.title} </button> */}
                                            </>
                                        );
                                    })}
                            </div>
                        )}

                        {topicData?.data?.suggestedReading?.length > 0 && (
                            <div className="col-12 gradient-color7 p-4 rounded mt-4">

                            <h3 className="mt-4 fw-bold">Books</h3>
                            <p className="mb-3">
                                These are the books, You can read/download these books by clicking on the button.
                            </p>
                            <hr />

                            {topicData.data &&
                                topicData.data.suggestedReading.map((article: any, index: number) => {
                                    return (
                                        <>
                                            <button key={article.title + (Math.random() * index + 6)} className="btn btn-danger m-1 p-3"

                                                // onClick={() => window.open(article.link, "_blank")}
                                                > {article.title} </button>
                                        </>
                                    );
                                })}
                        </div>
                        )}


                        {topicData?.data?.pastpapers?.length == 0 && topicData?.data?.tutorials?.length == 0 && topicData?.data?.projects?.length == 0 && topicData?.data?.articles?.length == 0 && topicData?.data?.courses?.length == 0 &&
                            <h2 className="text-start fw-bold p-5">Data Will be added soon</h2>
                        }
                    </div>


                </div>
            </div>
        </>
    );
};

export default Topic

