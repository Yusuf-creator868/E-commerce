import React, { useEffect, useState } from 'react'
import RelatedProducts from './RealatedProducts'
import { useParams } from 'react-router-dom'
import { BASE_URL } from '../../api'
import api from '../../api'


export default function ProductPage(){
    const {slug} = useParams()
    const [product, setproduct] = useState({})
    const [similarprod, setsimilarprod] = useState([])
    const cart_code = localStorage.getItem("cart_code")
    const [inCard, setinCard] = useState(false)

    const new_item = {cart_code: cart_code, product_id: product.id}



    function add_Item(){
        api.post("add_item/", new_item)
        .then(res => {
            console.log(res.data)
            setinCard(true)
        })
        .catch(err => {
            console.log(err.message)
        })
    }
    
    
    useEffect(function(){
        if(product.id){

            api.get(`product_in_cart?cart_code=${cart_code}&product_id=${product.id}`)
    
            .then(res => {
                setinCard(res.data.product_in_cart)
            })
    
            .catch(err=> {
                console.log(err.message)
            })
        }
        
    }, [cart_code, product.id])


    useEffect(function(){
        api.get(`product_detail/${slug}`)
        .then(res => {
            console.log(res.data)
            setproduct(res.data)
            setsimilarprod(res.data.similar_products)
        })
        .catch(err=>{
            console.log(err.message)
        })
    }, [slug])

    
  return (
    <div>
        {/* <ProductPagePlaceHolder/> */}
        <section className='py-3'>
            <div className='container px-4 px-lg-5 my-5'>
                <div className='row gx-4 gx-lg-5 align-items-center'>
                    <div className='col-md-6'>
                        <img 
                            className='card-img-top mb-5 mb-md-0'
                            src={`${BASE_URL}${product.image}`}
                            alt="..." 
                        />
                    </div>
                        <div className='col-md-6'>
                            <div className='small mb-1'>SKU: BST-498</div>
                            <h1 className='display-5 fw-bolder'>{product.name}</h1>
                            <div className='fs-5 mb-5'>
                                <span>${product.price}</span>
                            </div>
                                <p className='lead'>
                                    {product.description}
                                </p>
                                <div className='d-flex'>
                                    <input 
                                        className='form-control text-center me-3'
                                        type="num" 
                                        value="1" 
                                        id="inputQuantity"
                                        style={{ maxWidth: "3rem" }}
                                        readOnly
                                     />
                                     <button 
                                        className='btn btn-outline-dark flex-shrink-0'
                                        type='button'
                                        onClick={add_Item}
                                        disabled={inCard}>
                                        
                                        {inCard ? "Added" : "Add to Card"}
                                     </button>
                            </div>
                    </div>
                </div>
            </div>
        </section>
        <RelatedProducts products={similarprod}/>
    </div>
  )
}