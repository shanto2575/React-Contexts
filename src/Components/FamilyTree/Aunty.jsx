import React from 'react'
import Tom from './Tom'
import Gojo from './Gojo'


const Aunty = ({asset}) => {
    return (
        <div className='border'>
            <h3>Aunty</h3>
            <div className='flex border'>
                <Tom asset={asset}></Tom>
                <Gojo></Gojo>
            </div>
        </div>
    )
}

export default Aunty