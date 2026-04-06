import React from 'react'
import MySelf from './MySelf'
import Sister from './Sister'
import Borther from './Borther'

const Dad = ({asset}) => {
    return (
        <div className='border'>
            <h3>Dad</h3>
            <div className='flex border'>
                <MySelf asset={asset}></MySelf>
                <Sister></Sister>
                <Borther></Borther>
            </div>
        </div>
    )
}

export default Dad