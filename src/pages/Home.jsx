import React, { useState, useEffect } from 'react'
import axios from 'axios'

const API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/products"

function Home() {
    const [box, setBox] = useState([])

    async function getProducts() {
        try {
            const res = await axios.get(API)
            console.log(res);
            setBox(res.data)

        } catch (error) {
            console.log(error);

        }
    }

    useEffect(() => {
        getProducts()
    }, [])


    return (
        <div>
            {
                box.map((item) => (
                    <div key={item.id}>
                        <img src={item.avatar} alt="" />
                        <h3>{item.title}</h3>
                    </div>
                ))
            }
        </div>
    )
}

export default Home
