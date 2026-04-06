import React, { use } from 'react'
import Dad from './Dad'
import Uncle from './Uncle'
import Aunty from './Aunty'
import { MoneyDonate } from './FamilyTree'

const Grandpa = ({asset}) => {
    const {money,setmoney}=use(MoneyDonate)

    const handleDonateMoney=()=>{
        setmoney(money+50000)
    }
    return (
        <div className='border '>
            <h3>Grandpa</h3>
            <div className='flex'>
                <Dad asset={asset}></Dad>
                <Uncle></Uncle>
                <Aunty asset={asset}></Aunty>
            </div>
            <button onClick={handleDonateMoney}>Donate 50k</button>
        </div>
    )
}

export default Grandpa