import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';


export function VideoModal(props) {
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


      <Modal onHide={() => setShow(false)} className="" style={{ zIndex: '11111' }} show={show} fullscreen={fullscreen}>

        <Modal.Header className='border-secondary' closeButton style={{ backgroundColor: '#030f25' }}>
          <Modal.Title>{props.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: '#030f25' }}>
          <div className="container" >
            <div className="row justify-content-center">


              <iframe className='col-12  p-0 m-0 bg-dark border-secondary rounded' style={{ minHeight: '70vh', border: '1px solid white' }} src={props.link} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>


              {/* <div className="col-12  gradient-color7 p-4 rounded mt-4">
                <h3 className="mt-2 fw-bold">Active User Notes</h3>
                <p className="mb-0">
                  These are the notes that are being taken by the active users. You can read them and take notes for yourself.
                </p>
                <hr />

                <button className="btn btn-warning m-1 p-3">Mark</button>
                <button className="btn btn-warning m-1 p-3">Yasir</button>
                <button className="btn btn-warning m-1 p-3">Farooq</button>
                <button className="btn btn-warning m-1 p-3">Aleena</button>
              </div> */}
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