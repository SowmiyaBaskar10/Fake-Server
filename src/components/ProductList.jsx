import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
const ProductList = () => {

let [products, setProducts] = useState( [] )
let [error, setError] = useState ( "" )
let [isLoading, setIsLoading] = useState( false )


  //API call we use useEffect hook
  // useEffect hook only one time it renders with dependency
  useEffect( ()=>{
    fetch( "http://localhost:4000/products" , { method : "GET" } )

    //.then( ( response)=>{ console.log(response.json())} ); // to check the data

    .then( (response)=>{ 
      if(response.ok)
      {
         return(response.json())
      }
      else{
        throw new error ( "Search proper data")
      }
     } )
    .then( (data) =>{setProducts(data)} )
    .catch( (error)=> {
      setError( error.message)
    })
    .finally( ()=>{
      setIsLoading( false )
    })
  } , [])


  if(isLoading)
  {
   return( <div> 
    <h1> isLoading ... </h1>
    </div>)
  }
  else{
  return (
    <div>
      <h1>ProductList</h1>
        {
          products.length !== 0 &&
          <section className='products'>
          {
            products.map(  (product)=>{
              return(
                    <Card  key={ product.id} style={{ width: '18rem' }} className='clsProduct'>
                      <center>
                      <Card.Img variant="top" src={product.image}  style={{ width: '9rem' , height : "12rem"}}/>
                      </center>
                      <Card.Body>
                        <Card.Title>{product.title}</Card.Title>
                        <Card.Text style={ {overflow:"scroll", height:"200px"} }>
                          {product.description}
                        </Card.Text>
                       
                      </Card.Body>
                      <Card.Footer style={ {display:"flex", justifyContent:"space-evenly" , alignItems:"center"} }>
                         <Card.Text>
                          ${product.price}
                        </Card.Text>
                         <Button variant="primary">Add to cart</Button>
                      </Card.Footer>
                    </Card>
              )
            } )
          }
        </section>
        }
        {
          error &&  <h3> { error }</h3>
        }
       
      </div>
  )
  }
}

export default ProductList