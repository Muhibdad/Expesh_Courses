import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { SiDiscord } from "react-icons/si"
import { BiCoffeeTogo } from "react-icons/bi"
import { RiFacebookCircleFill } from "react-icons/ri"
import { FaLinkedinIn } from "react-icons/fa"
import { useRouter } from 'next/router';
import { useState } from 'react';
import { FormModal1 } from '../Findme/FormModal1';

export const Header = () => {
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter()

  return (
    
    <Navbar collapseOnSelect expand="md" className='py-2' variant="dark" style={{ backgroundColor: "rgba(17, 17, 37,.1)", zIndex: "1111" }}>
      <Container className=''>
        <Link href="/" className="navbar-brand fs-4 ">
          <img style={{ width: "25px" }} src="/imgs/logo.png" alt="" />
          <span className="mx-2" style={{ fontSize: "20px" }}> Expesh </span>
        </Link>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
          <Nav className="align-items-end align-items-md-center">
            <Link href="/" className={`nav-link ${router.pathname == "/" && "active"} fw-bold px-2`}>
              Home
            </Link>
            <Link href="/topics" className={`nav-link ${router.pathname == "/topic" && "active"} fw-bold px-2`}>
              Topics
            </Link>
            <div className='px-2 d-none d-md-block'>|</div>
            <div className=" justify-content-end mx-md-1 d-none d-md-block">
              {/* <Link target="_blank" href="https://discord.gg/WcHFJxVY" className='mx-1 p-0 my-0 text-light'>
              <SiDiscord />
            </Link> */}
              {/* <Link target="_blank" href="https://www.facebook.com/expesh" className='mx-1 p-0 my-0 text-light'>
              <RiFacebookCircleFill/>
            </Link> */}
              <Link target="_blank" href="https://www.linkedin.com/company/expesh/" className='mx-1 p-0 my-0 text-light'>
                <FaLinkedinIn />
              </Link>
              <Link target="_blank" href="https://www.buymeacoffee.com/expesh" className='mx-1 p-0 my-0 text-light'>
                <BiCoffeeTogo className='text-warning' />
              </Link>
            </div>
            <div className='mx-md-3'>
              <Link href="/us" className={`btn  fw-bold ${router.pathname == "/us" ? "btn-light" : "btn-outline-light"}`}>
                Lets Talk
              </Link>

            </div>


            {/* <FormModal1 /> */}
            {/* <Link href="/blog" className={`nav-link ${router.pathname == "/blog" && "active"} fw-bold px-2`}>
              Blog
            </Link>
            <Link href="/build" className={`nav-link ${router.pathname == "/build" && "active"} fw-bold px-2`}>
              Build
            </Link> */}
            {/* {isLoading ? 
            <button className='btn btn-outline-light py-1 px-4 mx-3 d-block d-md-none disabled'>Proccessing..</button> 
            : !user ?
            <button className='btn btn-outline-light py-1 px-4 mx-3 d-block d-md-none' onClick={googleSignupFunc}>Sign in</button> :
            <button className="nav-link fw-bold px-2 d-block d-md-none btn" onClick={logoutBtn}>
                Logout
            </button>
            
            } */}

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
