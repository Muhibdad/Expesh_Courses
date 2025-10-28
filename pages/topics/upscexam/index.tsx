import Link from 'next/link'
import React from 'react'
import { BiArrowBack } from 'react-icons/bi'

const upscexam = () => {
    return (
        <div className="container mt-5 pb-5 rounded text-light">

            <div className="container">
                <div className="row justify-content-center" style={{ zIndex: '111' }}>
                    <div className="col-12 ">
                        <Link href="/topics" className=" fs-3 text-light p-0 m-0">
                            <BiArrowBack />
                        </Link>
                    </div>
                    <div className="col-12 py-3">
                        <h1 className="d-none d-lg-block text-custom-col" style={{ fontSize: "60px", fontWeight: "600" }}>UPSC Exam Preparation Resources</h1>
                        <h1 className="d-lg-none d-block text-custom-col" style={{ fontSize: "40px", fontWeight: "1000" }}>UPSC Exam Preparation Resources</h1>
                    </div>

                    <div className="col-12 p-4 rounded ">
                        <h3 className="fw-bold">Working on this page, check back soon</h3>

                    </div>
                </div>


            </div>

        </div>
    )
}

export default upscexam