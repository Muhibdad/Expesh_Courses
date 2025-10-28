import Link from 'next/link'
import React from 'react'
import { Card as ReactCARD, CardGroup } from 'react-bootstrap'

const TopicCard = ({title, sideTitle, desc, img, index, classTop, link}) => {
    return (
        <Link href={link? link : title == "roadmap" ? "/roadmap" : `/topics/programming/${title.toLowerCase()}`} className={classTop}>
            <ReactCARD className="text-white topics  border-dark">
            <h1 style={{position:"absolute",fontSize: "30px", right:"10px", bottom: "0px", opacity: "0.2",fontWeight: "1000"}} className="text-warning">{sideTitle? sideTitle : title.toUpperCase() }</h1>
            <ReactCARD.Img className='h-100' style={{opacity: "0.2"}} src={img} alt="" />
                <ReactCARD.ImgOverlay >
                    <ReactCARD.Title className={` fs-3 text-light`} >{title}</ReactCARD.Title>
                    <ReactCARD.Text className='text-secondary'>{desc?.slice(0,200)}.. read more</ReactCARD.Text>
                </ReactCARD.ImgOverlay>
            </ReactCARD>
        </Link>
    )
}

export default TopicCard