import React from 'react'

const ShoppingCart = (props) => {

    const shopCart = [
        {food: 'bread', drink: 'water'},
        {food: 'cheese', drink: 'sprite'},
        {food: 'spaget', drink: 'coffee'},
        {food: 'xinkali', drink: 'cocacola'}
    ]

    
    return (
        <div className={`mt-[100px]`}>
            {props.valid ? (
                shopCart === 0 ? (
                    <p>you don't have items</p>
                ) : (
                    <p>you have {shopCart.length} {shopCart.length > 1 ? 'items' : 'item'}</p>
                )
            ) : (
            <p>you aren't registered yet</p>
            )}
        </div>
    )

}



const ResultCart = () => {


    return (
        <ShoppingCart valid={true} />
    )

}
export default ResultCart