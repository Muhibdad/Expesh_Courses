import { Modal } from "react-bootstrap";
import { useState } from "react";
import { AiFillCloseCircle } from "react-icons/ai";

export const FormModal1 = (props) => {
  const [modal, setModal] = useState(false);

  const [email, setEmail] = useState('');

  const [isLoading, setIsLoading] = useState(true);
  

  

  return (
    <>
      <button className='btn btn-outline-light py-1 px-4 mx-3' onClick={() => setModal(true)}>Get Updates</button>

      <Modal
        show={modal}
        size="lg"
        style={{zIndex: "111111"}}
        onHide={() => setModal(false)}
      >
        <Modal.Body className="p-5 " >
          <span
            style={{
              position: "absolute",
              right: "0",
              top: "0",
              cursor: "pointer",
            }}
            onClick={() => setModal(false)}
            className="fs-3 p-2 py-0 m-3"
          >
            <AiFillCloseCircle />
          </span>
          <h4>Sign up for community updates:</h4>
          <p>We are constantly updating our list of resources, so be sure to check back often. Subscribe to our modal to get updates.</p>
          <div className="input-group mb-3 bg-light rounded-pill" >
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              className="form-control"
              placeholder="Your Email Address"
              style={{border: "0px"}}
              required
            />
            <div className="input-group-append">
              {isLoading ?
              <button className="btn btn-light btn-color3 fw-bold py-2 px-3 disabled" >
                processing..
              </button>
            :  
            nothing
            // <button className="btn btn-color3 fw-bold py-2 px-3" onClick={addEmailFunc}>
            //     Submit
            //   </button>
            }
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};
