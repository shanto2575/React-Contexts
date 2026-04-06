import React, { useState } from 'react'

const ProductForm = ({handleAddProduct}) => {
    const [error, seterror] = useState('')
    const handlerForm=(e)=>{
        e.preventDefault()
        const name=e.target.name.value;
        const price=e.target.price.value;
        const quantity=e.target.quantity.value;
        
        // validation

        if(name.length==0){
            seterror('Place Provide a Product Name')
            return;
        }
        else if(price.length==0){
            seterror('Place provide a Prodcut Price')
            return;
        }
        else if(quantity.length==0){
            seterror('Place provide a Prodcut quantity')
            return;
        }
        else{
            seterror('')
        }


        const newProduct={
            name,
            price,
            quantity
        }
        // console.log(newProduct)
        handleAddProduct(newProduct)
    }
    return (
        <div>
            <form onSubmit={handlerForm}>
                <input type="text" name='name' placeholder='Product Name' /><br></br>
                <input type="text" name='price' placeholder='Product price' /><br></br>
                <input type="text" name='quantity' placeholder='Quantity' /><br></br>
                <input type="submit" value="Submit" />
            </form>
            <p style={{color:'red'}}>{error}</p>
        </div>
    )
}

export default ProductForm