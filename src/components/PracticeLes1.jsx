import React from 'react'
import dayjs from 'dayjs'

const PracticeLes1 = () => {

      let name = 'Nikoloz';
      let productCost = 10 + 2 * 8;
      let shippingCost = 5;
      console.log(productCost)
      console.log(dayjs().format('MMMM D'))

        return (
          <div>
          <button>Btn</button>
          <p>Paragraph text {'asd'+'dsa'}</p>
          <hr />
          <button>Good job!</button>
          <p>my name is {name}</p>
          <hr />
          <p>Cotton socks</p>
          <p>Price: $10</p>
          <button>Add to Cart</button>
          <hr />
          <p>Product cost: ${productCost}</p>
          <p>Shipping cost: ${shippingCost}</p>
          <p>Total cost: ${productCost + shippingCost}</p>
          <button>Place your order</button>
          <hr />
          <p>Today is {dayjs().format('MMMM D')}</p>
          <p>Current time: {dayjs().format('HH:mm:ss')}</p>
          <hr />
          <hr />
          <hr />
        </div>
        )

}
export default PracticeLes1