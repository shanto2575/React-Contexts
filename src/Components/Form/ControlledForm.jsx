import React, { useState } from 'react'

const ControlledForm = () => {

    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')
    const handlerForm=(e)=>{
        e.preventDefault()
        console.log('email Value: ' + email)
        console.log('Password Value: ' + password)
    }
    return (
        <div>
            <form onSubmit={handlerForm}>
                <input type="email"  onChange={(e)=>setemail(e.target.value)} name="" id="" /><br></br>
                <input type="password" value={password} onChange={(e)=>setpassword(e.target.value)} name="" id="" /><br></br>
                <input type="submit" value="Submit" />
            </form>
        </div>
    )
}

export default ControlledForm