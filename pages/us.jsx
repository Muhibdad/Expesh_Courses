import Head from "next/head";
import Link from "next/link";
import React from "react";
import { BiCoffeeTogo } from "react-icons/bi"

const Us = () => {
  return (
    <>
    <Head>
      <title>Lets talk</title>
    </Head >
      <div className="container py-5 ">
        <div className="row d-flex align-items-center justify-content-center">
          <div className="col-12  text-lg-start  ">
            <h1 className=" d-none d-lg-block" style={{ fontSize: "90px", fontWeight: "900", }}>
              Let{"'"}s Talk
            </h1>

            <h1 className=" d-lg-none d-block" style={{ fontSize: "50px", fontWeight: "900" }}>
              Let{"'"}s Talk
            </h1>
            <div className=''>
              <p className="fs-5  text-secondary">
                Expesh offers free programming videos, articles, and tutorials resources to help developers learn to code and become a better programmer.
              </p>
              <p className="fs-5  text-secondary">
                If you have any questions or need help with anything related to programming, please contact us. We are always happy to help and will do our best to assist you
              </p>

            </div>

            <div className="justify-content-center">
              <Link target="_blank" href="https://forms.gle/6fKyLtMEuNvc1cf97" className="btn cutout my-1 btn-color1 fw-bold py-2 mx-2 px-4">
                <span className='px-1'>Submit your response</span>
              </Link>
              <br />
            </div>
          </div>
        </div>

        <div className="row d-flex align-items-center justify-content-center" style={{ minHeight: '50vh' }}>
          <div className="col-12 text-lg-start  ">
            <h1 className=" d-none d-lg-block" style={{ fontSize: "90px", fontWeight: "900", }}>
              Support us
            </h1>

            <h1 className=" d-lg-none d-block" style={{ fontSize: "50px", fontWeight: "900" }}>
              Support us
            </h1>
            <div className=''>
              <p className="fs-5  text-secondary">
                Support us over Patreon, By becoming a patreon, you will be helping to keep our website running and improving. Your support will help us to continue to bring you interesting and informative content, and we are grateful for your help. Thank you!
              </p>

            </div>

            <div className="justify-content-center">
              <Link target="_blank" href="https://www.patreon.com/expesh" className="btn cutout my-1 btn-color1 fw-bold py-2 mx-2 px-4">
                <span className='px-1'>Support us</span>
              </Link>
              <br />
              or
              <br />
              <Link target="_blank" href="https://www.buymeacoffee.com/expesh" className="btn my-1 btn-outline-warning fw-bold py-2 mx-2 px-4">
                <span className='px-1'><BiCoffeeTogo className='fs-3' /> Buy me a coffee</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Us;
