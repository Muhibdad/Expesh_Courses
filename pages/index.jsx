import Head from 'next/head'
import Image from 'next/image'
import { useEffect } from 'react'
import { Section1 } from '../components/Home/Section1'
import Section2 from '../components/Home/Section2'
import { Section3 } from '../components/Home/Section3'
import { Section4 } from '../components/Home/Section4'


export default function Home() {

  return (
    <div>
      <Head>
        <title>Expesh - Start your Coding Adventure</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&display=swap" rel="stylesheet"></link>
      </Head>

      <Section1 />
      {/* <Section4 /> */}
      <Section2 />
      {/* <Section3 /> */}

    </div>
  )
}
