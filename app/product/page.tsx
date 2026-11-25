'use client'

import axios from "axios"
import { useEffect, useState } from "react"



const Product = () => {
    const [data , setdata] = useState([])
    async function get() {
        try {
         const {data} =   await axios.get('https://6aaa5efdff4dd5698b4e7685.mockapi.io/panel')
            return  data
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=>{
        get()
    },[])


  return (
    <div>
     {
        data.map((elem) => {
            return <div key={elem.id}>
                <h1>{elem.name}</h1>
            </div>
        })
     }
    </div>
  )
}

export default Product
