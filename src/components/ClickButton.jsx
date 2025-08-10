import React from 'react'

const ClickButton = ({count, setCount}) => {
        
    function clicked() {
        setCount(count + 1)
    }

    return (
        <div>
        <button onClick={clicked}>Clicked {count} {count === 1 ? 'time' : 'times'}</button>
        </div>
    )

}
export default ClickButton