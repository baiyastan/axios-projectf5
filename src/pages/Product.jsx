import React, { useState, useEffect } from 'react'
import apiClient from '../axios/axios'

function Product() {
    const [category, setCategory] = useState('')
    const [list, setList] = useState([])

    async function createCategory() {
        try {
            const res = await apiClient.post('/products/categories/', { name: category })
            console.log(res);

        } catch (error) {
            console.log(error);
        }
    }

    async function getCategory() {
        try {
            const res = await apiClient.get("/products/categories/")
            console.log(res);
            setList(res.data)
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getCategory()
    }, [])

    return (
        <div>
            <div className='category'>
                <input onChange={(e) => setCategory(e.target.value)} type="text" value={category} placeholder='category' />
                <button onClick={createCategory}>Create Category</button>
            </div>

            <div className='product'>
                <input type="text" placeholder='name' />
                <input type="text" placeholder='description' />
                <input type="text" popover='price' />
                <input type="text" placeholder='url' />
                <select>
                    {
                        list.map((item) => (
                            <option key={item.id}>{item.name}</option>
                        ))
                    }
                </select>
            </div>
        </div>
    )
}

export default Product
