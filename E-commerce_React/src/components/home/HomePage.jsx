import React, { useEffect, useState } from 'react'
import Header from "./Header"
import CardContainer from "./CardContainer"
import api from '../../api'
import { randomValue } from '../../RandomCartCode'


export default function HomePage(){

  const [products, setproducts] = useState([])

  useEffect(function(){
    if(localStorage.getItem("cart_code") === null){
      localStorage.setItem("cart_code", randomValue)
    }
  }, [])

  useEffect(() => {
    api.get("/products/")
    .then(res => {
      console.log(res.data)
      setproducts(res.data)
    })

    .catch(err => {
      console.log(err.message)
    })
    
  }, [])


return (
    <div>
      <Header/>
      <CardContainer products = {products}/>
    </div>
  )
}

