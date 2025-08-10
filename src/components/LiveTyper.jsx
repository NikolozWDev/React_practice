import React from 'react'

const LiveTyper = () => {

    const [inputText, setInputText] = React.useState('')

    function saveInputText(event) {
        setInputText(event.target.value)
    }
    function resetButton() {
        setInputText('')
    }
    function exampleButton() {
        setInputText('Alice')
    }

    return (
        <div>
            <input onChange={saveInputText} value={inputText} type="text" placeholder="Type a name here"/>
            <button onClick={resetButton}>Reset</button>
            <button onClick={exampleButton}>Example</button>
            <p>Hello {inputText}</p>
        </div>
    )

}
export default LiveTyper