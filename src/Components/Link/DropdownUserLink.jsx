import React from 'react'
import { Link } from 'react-router-dom'


const DropdownUserLink = ({ url, title, handleClose }) => {
    return (
        <Link
            to={url}
            className='text-sm font-semibold hover:bg-gray-100 p-2 text-gray-500 duration-300 ease-in-out hover:text-primary '
            onClick={handleClose}
        >
            {title}
        </Link>
    )
}

export default DropdownUserLink