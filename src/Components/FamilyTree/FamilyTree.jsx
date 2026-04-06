import React, { createContext, useState } from 'react'
import Grandpa from './Grandpa'
import './Family.css'

export const AssetContext = createContext('')

export const MoneyDonate = createContext(0)

const FamilyTree = () => {
    const [money, setmoney] = useState(0)
    const asset = 'Diamond'
    const NewAsset = 'Gold'
    return (
        <div className='border'>
            <h3 >FamilyTree</h3>
            <p>Total Donate: {money}</p>
            <MoneyDonate value={{money,setmoney}}>
                <AssetContext.Provider value={NewAsset}>
                    <Grandpa asset={asset}></Grandpa>
                </AssetContext.Provider>
            </MoneyDonate>
        </div>
    )
}

export default FamilyTree
