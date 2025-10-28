import Head from 'next/head'
import React from 'react'
import { Roadmap } from '../components/Topics/roadmap'

const roadmap = () => {
    return (
        <>
        <Head>
            <title>Expesh - Web Dev Roadmap</title>
        </Head>
            <div>
                <Roadmap />
            </div>
        </>
    )
}

export default roadmap