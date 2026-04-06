import React from 'react'
import Special from './Special'

const Tom = ({asset}) => {
    // console.log(asset)
    return (
        <div className='border'>
            <h3>Tom</h3>
            <Special asset={asset}> </Special>
        </div>
    )
}

export default Tom
