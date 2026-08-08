import React, { useState, useEffect } from 'react'
import apiClient from '../axios/axios'


function AllProducts() {

    async function getProducts() {
        try {
            const res = await apiClient.get("/products/")
            console.log(res);

        } catch (error) {
            console.log(res);

        }
    }

    useEffect(() => {
        getProducts()
    }, [])

    return (
        <div>

        </div>
    )
}

export default AllProducts
