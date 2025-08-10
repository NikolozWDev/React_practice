import React from 'react'
import Authenticate from '../components/Authenticate'
import BtnClicking from '../components/BtnClicking'
import ButtonExc from '../components/ButtonExc'
import ClickButton from '../components/ClickButton'
import Ecommerce from '../components/Ecommerce';
import LiveTyper from '../components/LiveTyper'
import LoginForm from '../components/LoginForm'
import PracticeLes1 from '../components/PracticeLes1'
import Listing from '../components/Listing'
import PropsData from '../components/PropsData'
import ResultCart from '../components/ShoppingValid'
import WeatherGen from '../components/WeatherGen'

const ReactBasics = () => {

        const [count, setCount] = React.useState(0)

        function resetCount() {
          setCount(0)
        }
        
        return (
        <div>

          <PracticeLes1 />
          <LoginForm />

          <Ecommerce product='Cotton socks' price='10.90' discountPrice='5.45' image="images/cotton-socks.png" />
          <Ecommerce product='Tennis balls' price='6.00' image="images/plain-t-shirt.png" />
          <Ecommerce product='Plain T-Shirt' price='7.99' image="images/tennis-balls.png" />

          <ClickButton count={count} setCount={setCount} />
          <ClickButton count={count} setCount={setCount}/>
          <button onClick={resetCount}>Reset</button>

          <LiveTyper />

          <ButtonExc />

          <Authenticate />

          <BtnClicking />

          <Listing />

          <PropsData />

          <ResultCart />
          
          <WeatherGen temp={30} isLogged={true} isAdmin={false} />
        
        </div>
        )

}
export default ReactBasics