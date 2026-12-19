import React from 'react'

const ProductsCard = ({product , del}) => {

  return (

  
    <div className='p-4 border-2 h-fit flex flex-col gap-4 rounded'>
      <div className="w-40 h-40">
        <img src={product.image} 
        alt="" />
      </div>
      <div className='w-40 '>
        <h2 className='font-semibold'>{product.title.substring(0,10)}</h2>
        {/* substring is used to truncate the text in products */}
        <p className='text-xs'>{product.category}</p>
        <p className='text-green-400'>{product.price}</p>
      </div>
      <button  onClick ={()=>del(product.id)}className='p-2 bg-red-500'>Delete</button>
    </div>
  )
}

export default ProductsCard
