import React, { useContext } from 'react'
import { AssetContext } from './FamilyTree'

const Special = ({asset}) => {
    const newAsset=useContext(AssetContext)
    return (
        <div className='border'>
            <h3>Special</h3>
            <p>Asset : {asset}</p>
            <p>NewAsset : {newAsset}</p>
        </div>
    )
}

export default Special
