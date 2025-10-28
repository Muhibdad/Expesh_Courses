import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';


export function PictureModal(props) {
  const [fullscreen, setFullscreen] = useState(true);
  const [show, setShow] = useState(false);
  const [signupModal, setSignupModal] = useState(false);

  // SHOW MODAL
  function handleShow(breakpoint) {
    setFullscreen(breakpoint);
    setShow(true);
  }

  return (
    <>

      {/* {!user ?
      <button className={` m-1 ${props.btn}  fw-bold p-3`}  style={{fontSize: '15px'}} onClick={() => setSignupModal(true)}>
        {props.title}
      </button>
  :  
        <button className={` m-1 ${props.btn}  fw-bold p-3`}  style={{fontSize: '15px'}} onClick={() => handleShow(true)}>
          {props.title}
        </button>
  } */}

      <button className={` m-1 ${props.btn}  fw-bold p-3`} style={{ fontSize: '15px' }} onClick={() => handleShow(true)}>
        {props.title}
      </button>


      <Modal onHide={() => setShow(false)} className="" style={{ zIndex: '11111' }} show={show} fullscreen>

        <Modal.Header className='border-secondary' closeButton style={{ backgroundColor: '#030f25' }}>
          <Modal.Title>{props.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: '#030f25' }}>
          <div className="container" >
            <div className="row justify-content-center">


            {props.links ? props.links?.map((item, index) => {
                return <img key={Math.random + index} src={item} alt="img" className="col-12 col-md-7 m-2"/>
            }) : "On progress"}

              {/* <img src={props.link} alt="img" className="col-12 col-md-6" /> */}


              {/* <div className="col-12 col-md-4 mt-4">
                  <h5 className="py-1">Name: Lorem, ipsum.</h5>
                  <h5 className="py-1">Channel: Lorem ipsum dolor sit.</h5>
                  <h5 className="py-1">Total Time: 3 hours</h5>
                  <h5 className="py-1">Video Title: {props.shorttitle}</h5>
                </div> */}

            </div>
          </div>

        </Modal.Body>
      </Modal>


    </>
  );
}