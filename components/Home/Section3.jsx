import React from "react";

export const Section3 = () => {


    const faqs = [
        {
            q: 'What programming languages does Expesh provide resources for?',
            a: 'Expesh provides free resources related to a wide range of programming languages, including JavaScript, Php, Rust, Solidity and many more.'
        }, {
            q: 'Does Expesh offer any paid services?',
            a: 'No, all of our resources are completely free. We do not offer any paid services.'
        }, {
            q: 'Can I contribute to Expesh?',
            a: 'Yes! We welcome contributions to our resources from our community. Unfortunatly right now there is no way in our website that you can contribute, soon we are going to add a seperate section for it.'
        }, {
            q: 'Will Expesh get updated with new content?',
            a: 'Yes! We are always looking for ways to improve our resources and add new content. We update our website frequently, so be sure to subscribe to our newsletter.'
        },
    ]

    return (
        <div style={{backgroundColor: "black"}}>
            <div className="container py-5 rounded">
                <div className="row mb-4">
                    <h2 className=" fw-bold" style={{ fontSize: "5rem" }}>
                        FAQs
                    </h2>
                </div>


                <div className="row">
                    <div className="col-4 d-none d-lg-block">
                        <img className="img-fluid h-100 rounded" style={{ opacity: "0.7" }} src="https://images.pexels.com/photos/5428828/pexels-photo-5428828.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="" />
                    </div>
                    <div className="col">
                        <div className="row">
                            {faqs.map((faq, index) => {
                                return (
                                    <div key={faq.q + faq.a} className="col-12 p-4 mt-2 rounded py-2">
                                        <div className="row">
                                            <div className="col" style={{ display: "flex", justifyContent: "center", alignContent: "center", flexDirection: "column" }}>
                                                <p className=" m-0 p-0">Question # {index + 1}</p>
                                                <h5 className="m-0 ">{faq.q}</h5>
                                                <p className="">{faq.a}</p>
                                            </div>

                                        </div>
                                    </div>
                                )
                            })}

                        </div>

                    </div>



                </div>

                {/* <div className="row justify-content-center" >
                <div className="col-xl-12">
                    <div className="row">
                        <div className="col-lg-6 px-5 py-2 rounded-pill" style={{ backgroundColor: "black", border: "2px solid gray", display: "flex", alignItems: "center" }}>
                            <div>

                                <h4 className="p-0 m-0 text-custom-color2">What is Expesh?</h4>
                                <p className="p-0 m-0">Expesh is providing content related to different programming languages.</p>
                            </div>
                        </div>
                        <div className="col-lg-6 px-5 py-2 rounded-pill" style={{ backgroundColor: "black", border: "2px solid gray", display: "flex", alignItems: "center" }}>
                            <div>

                                <h4 className="p-0 m-0 text-custom-color2">What am i getting from Expesh?</h4>
                                <p className="p-0 m-0">You are getting courses, videos articles related to differnt programming languages created by some very talented people on internet.</p>
                            </div>
                        </div>
                        <div className="col-lg-6 px-5 py-2 rounded-pill" style={{ backgroundColor: "black", border: "2px solid gray", display: "flex", alignItems: "center" }}>
                            <div>

                                <h4 className="p-0 m-0 text-custom-color2">How can I contribute to Expesh?</h4>
                                <p className="p-0 m-0">Text over my fb, instagram or twitter account.</p>
                            </div>
                        </div>
                        <div className="col-lg-6 px-5 py-2 rounded-pill" style={{ backgroundColor: "black", border: "2px solid gray", display: "flex", alignItems: "center" }}>
                            <div>

                                <h4 className="p-0 m-0 text-custom-color2">What is Expesh?</h4>
                                <p className="p-0 m-0">Expesh is providing content related to different programming languages.</p>
                            </div>
                        </div>
                        <div className="col-lg-6 px-5 py-2 rounded-pill" style={{ backgroundColor: "black", border: "2px solid gray", display: "flex", alignItems: "center" }}>
                            <div>

                                <h4 className="p-0 m-0 text-custom-color2">What am i getting from Expesh?</h4>
                                <p className="p-0 m-0">You are getting courses, videos articles related to differnt programming languages created by some very talented people on internet.</p>
                            </div>
                        </div>
                        <div className="col-lg-6 px-5 py-2 rounded-pill" style={{ backgroundColor: "black", border: "2px solid gray", display: "flex", alignItems: "center" }}>
                            <div>

                                <h4 className="p-0 m-0 text-custom-color2">How can I contribute to Expesh?</h4>
                                <p className="p-0 m-0">Text over my fb, instagram or twitter account.</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div> */}
            </div>

        </div>
    );
};
