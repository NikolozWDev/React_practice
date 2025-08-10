import React from 'react'

const Ecommerce = ({product, price, discountPrice, image}) => {

    return (
        <div>
            <img src={image} width='50' />
            <p>{product}</p>
        {discountPrice && 
            <del>Price: ${price}</del>
            }
        {!discountPrice && 
            <p>Price: ${price}</p>
            }
        {discountPrice && 
            <p>Discount price: ${discountPrice}</p>
            }
            <button>Add to Cart</button>
            <hr />
            <hr />
            <hr />
        </div>
    )
}
export default Ecommerce