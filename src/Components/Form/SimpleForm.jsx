import React from 'react'

const SimpleForm = () => {
    const handler=(e)=>{
        e.preventDefault()
        console.log(e.target.name.value)
        console.log(e.target.email.value)
    }
    return (
        <div>
            <form onSubmit={handler}>
                <input type="text" placeholder='Your Name' name='name'/>
                <br></br>
                <input type="text" placeholder='email' name='email' />
                <br></br>
                <input type="submit" value="Submit" />
            </form>
        </div>
    )
}

export default SimpleForm