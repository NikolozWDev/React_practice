import React from 'react'
import dayjs from 'dayjs'


const Authenticate = () => {

    const [show, setShow] = React.useState(false)
    const [time, setTime] = React.useState(dayjs().format('HH:mm:ss'))

    React.useEffect(() => {
        setInterval(() => {
        setTime(dayjs().format('HH:mm:ss'))
        }, 1000)
    }, [])

    function showPassword() {
        setShow(prev => !prev);
    }


    return (
        <div className={`mt-[50px]`}>
        <p className={`text-[22px] text-black`}>Hello, welcome to my website</p>
        <div className={`flex flex-col gap-[8px] mt-[16px]`}>
            <input type="Email" placeholder="Email" className={`input-class`} />
            <div className={`flex flex-row gap-[4px]`}>
            <input type={show ? 'text' : 'password'} placeholder="Password" className={`input-class`} />
            <button onClick={showPassword} className={`px-[10px] py-[6px] rounded-[8px] bg-gray-400 border-[1px] border-black text-black ${show ? 'opacity-[0.5]' : 'opacity-[1]'}`}>Show</button>
              </div>
            </div>
            <div className={`flex flex-row gap-[8px] mt-[10px]`}>
              <button className={`btn-class`}>Login</button>
              <button className={`btn-class`}>Sign up</button>
            </div>
            <p>Time: {time}</p>
          </div>
        )

}
export default Authenticate