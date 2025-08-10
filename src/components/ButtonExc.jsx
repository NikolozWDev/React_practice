import React from 'react'


const ButtonExc = () => {

    const [btnClick, setBtnClick] = React.useState(true)

    function btnClickFunc() {
        if(btnClick) {
        setBtnClick(false)
        } else {
        setBtnClick(true)
        }
    }

    return (
        <div>
            <button onClick={btnClickFunc} className={`text-white uppercase px-[12px] py-[8px] rounded-[8px] mt-[50px] transition-all duration-[0.2s] ${btnClick ? 'bg-btnColorOn' : 'bg-btnColorOff' }`}>
            {btnClick ? 'on' : 'off'}
            </button>
        </div>
    )

}
export default ButtonExc