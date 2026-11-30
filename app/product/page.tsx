'use client'

import axios from "axios"
import Link from "next/link"
import { useEffect, useState } from "react"

export type User = {
    id:number ,
    name : string
}



const Product = () => {
    const [data , setdata] = useState<User[]>([])
    async function get() {
        try {
         const {data} =   await axios.get<User[]>('https://6aaa5efdff4dd5698b4e7685.mockapi.io/panel')
            setdata(data)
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
            return <div className="py-5" key={elem.id}>
                <h1>{elem.name}</h1>
                <button><Link href={`/product/${elem.id}`}>Info</Link></button>
            </div>
        })
     }
    </div>
  )
}

export default Product
