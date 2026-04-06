import React from 'react'

const ActionForm = () => {
    const handlerActionForm=(forData)=>{
        console.log(forData.get('name'))
        console.log(forData.get('email'))
    }
    return (
        <div>
            <form action={handlerActionForm}>
                <input type="text" placeholder='Your Name' name='name'/>
                <br></br>
                <input type="text" placeholder='email' name='email' />
                <br></br>
                <input type="submit" value="Submit" />
            </form>
        </div>
    )
}

export default ActionForm
