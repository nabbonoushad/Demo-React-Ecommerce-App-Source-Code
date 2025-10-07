import data from './DB/prods.json'
import { Navigate, useParams } from "react-router-dom";
import Category from './Category'
import './css/Body.css'
import { useNavigate } from 'react-router-dom';
import React from 'react';

function SingleProduct(){
    let navigate = useNavigate();
    const { id, name } = useParams();

    const allProducts = Object.entries(data).flatMap(([_, products]) =>
        Object.entries(products)
    );
    const product = allProducts.find(([_, prodData]) => prodData.id == id);
    let prodCat;
    Object.entries(data).map((cat, i)=>{
        let doesContainProduct = Object.entries(cat[1]).find(([_, prodData]) => prodData.id == id);
        if(doesContainProduct != undefined || doesContainProduct != null){
            prodCat = cat[0]
        }
    })
    window.scrollTo(0, 0)
    let prodArr = [parseInt(id)]
    let setAddToCart = () => {
        let pastProds = localStorage.getItem('products')
        pastProds = JSON.parse(pastProds);
        if(pastProds != null){
            localStorage.setItem('products', JSON.stringify(pastProds.concat([id])))
        }else{
            localStorage.setItem('products', JSON.stringify([id]))
        }
    }
    return (
        <>
            {product ? (
                <>
                    <div className="container mt-5">
                        <div className="row">
                            <div className="col-md-6">
                            <img
                                src={product[1].image}
                                alt={product[0]}
                                className="img-fluid rounded"
                                id='headImg'
                            />
                            </div>
                            <div className="col-md-6">
                            <h1>{product[0]}</h1>
                            <h3 className="text-success">${product[1].price}</h3>
                            <p className="mt-3">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                                Pellentesque euismod, nisi vel consectetur euismod, nisl nisi 
                                consectetur nisi, euismod consectetur nisi nisl euismod nisi.
                            </p>
                            <button className="btn btn-outline-primary mt-3" onClick={()=>{setAddToCart()}}>Add to Cart</button>
                            <button className="btn btn-outline-success mt-3 mx-3" onClick={() => {navigate('/checkout', {state: {data: prodArr}})}}>Buy Now</button>
                            </div>
                        </div>
                    </div>
                    <hr />
                    <hr className='transparent-hr'/>
                    <hr className='transparent-hr'/>
                    <h1 className='related'>Related Products</h1>
                    <div className='lineDiv'>
                        <hr className='line'/>
                    </div>
                    <hr className='transparent-hr'/>
                    <Category cat={prodCat}></Category>
                </>
            ) : (
                <h1>Not Found</h1>
            )}
        </>
    )
}

export default SingleProduct