import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <div>
            Header
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/register">Regester</Link>
            <Link to="/product">Product</Link>
        </div>
    )
}

export default Header
