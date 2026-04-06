import React, { use } from 'react'
import { MoneyDonate } from './FamilyTree'


const Shraddha = () => {
    const {money,setmoney}=use(MoneyDonate)
    return (
        <div className='border'>
            <h3>Shraddha</h3>
            <button onClick={()=>setmoney(money+25000)}>Donate 25k</button>
        </div>
    )
}

export default Shraddha
