import React, { use } from 'react'
import Debu from './Debu'
import Shraddha from './Shraddha'
import { MoneyDonate } from './FamilyTree'


const Uncle = () => {
    const {money,setmoney}=use(MoneyDonate)
    return (
        <div className='border'>
            <h3>Uncle</h3>
            <div className='flex border'>
                <Debu></Debu>
                <Shraddha></Shraddha>
            </div>
            <button onClick={()=>setmoney(money+40000)}>Donate 40k</button>
        </div>
    )
}

export default Uncle
