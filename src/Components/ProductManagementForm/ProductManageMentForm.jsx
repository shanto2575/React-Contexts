import React, { useState } from 'react'
import ProductForm from './ProductForm'
import ProductTable from './ProductTable'


const ProductManageMentForm = () => {
    const [Product, setProduct] = useState([])

    const handleAddProduct=newProduct=>{
        const newProducts=[...Product,newProduct];
        setProduct(newProducts)
        
    }
    return (
        <div>
        <ProductForm handleAddProduct={handleAddProduct}></ProductForm>
            <ProductTable Product={Product}></ProductTable>
        </div>
    )
}

export default ProductManageMentForm
