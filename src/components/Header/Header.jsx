import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <div>
            Header
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/register">Regester</Link>
        </div>
    )
}

export default Header
