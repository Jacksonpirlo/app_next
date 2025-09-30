// import type { Product } from '../dto/Product';
import { PRODUCTS } from '../utils/products';
import { capitalize, toLowerCaseSafe, truncate, formatPrice } from '../utils/textUtils';
// import { Product } from '../dto/Product';

export default function ProductList() {
  return (
   <div className='flex flex-wrap items-center'>
    {
        PRODUCTS.map((product) => {
            return(
                
                <article className='bg-gray-800 m-5 rounded-4xl p-5 hover: hover:bg-blue-950 cursor-pointer shadow-xl' key={product.id}>
                    <h1 className='font-bold text-center'>Name: {capitalize(product.name)} </h1>
                    <img className='w-60 h-60 rounded-2xl mt-5 mb-5' src={product.img} alt="" />
                    <p> <span className='font-light'>Brand:</span> {toLowerCaseSafe(product.brand)} </p>
                    <p>  <span className='font-light'>Quantity:</span> {product.quantity} </p>
                    <div>
                        <p> <span className='font-light'>Amount:</span> {product.price.amount}</p>
                        <p><span className='font-light'>Price:</span> {product.price.price} $</p>
                        <p> <span className='font-light'>Currency:</span> {product.price.currency} </p>
                    </div>
                    <p> <span className='font-light'>Status:</span> {product.isActive ? 'For sale' : 'Sold'} </p>
                    <div>
                        <p> <span className='font-light'>Color:</span> <span>{product.specs?.color ? product.specs.color: 'None'}</span> </p>
                    </div>
                </article>
                
            )
        })
    }
   </div>
  );
}