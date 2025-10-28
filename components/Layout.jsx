import React from 'react'
import "bootstrap/dist/css/bootstrap.css"
import Loading from './Loading'
import { Header } from './Header/Header'

const Layout = ({ children }) => {
    return (
        <div className='App'>
            <Header />
            <Loading />
            {children}
        </div>
    )
}

export default Layout