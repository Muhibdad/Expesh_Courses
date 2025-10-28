import Head from 'next/head'
import Link from 'next/link'
import React, { useState } from 'react'
import { BiArrowBack } from 'react-icons/bi'
import { selftaughteducationdata } from '../../../lib/data'


export async function getServerSideProps(context) {
  const topicname = context?.query?.topic
  console.log(topicname);

  const particilarTopic = selftaughteducationdata.find(
    (lesson: any) => lesson.courseCode.toLowerCase() == topicname?.toLowerCase()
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


const topic = (props) => {
  const { title, desc, data, logo, img, channel } = props
  const topicData = props;
  // const [topicData, setTopicData] = useState({ title, desc, data, logo, img });
  return (
    <>
      <Head>
        <title>Expesh - {topicData.title}</title>
      </Head>
      <div className="topic_Data pb-5 roboto-thin">

        <div className="container">
          <div className="row justify-content-center"
            style={{ zIndex: '111' }}>
            <div className="py-3">
              <Link href="/topics/selftaughteducation" className=" fs-3 text-light p-0 m-0">
                <BiArrowBack />
              </Link>
            </div>
            <div className="col-12">
              <h2 className="fw-bold fs-1">{topicData.title}</h2>
              <p className="mb-3 ">{topicData.desc}</p>
            </div>


            <div className="col-12 gradient-color7 p-4 rounded mt-4">

              <p>Data will be added soon</p>
            </div>


          </div>


        </div>
      </div>
    </>
  )
}

export default topic