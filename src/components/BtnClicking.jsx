import React from 'react'


const BtnClicking = () => {

        const [click, setClick] = React.useState(0)
        const [autoClick, setAutoClick] = React.useState(false)

        React.useEffect(() => {
          let interval
          if(autoClick) {
            interval = setInterval(() => {
              setClick(prev => prev + 1)
            }, 200)
          }
          return () => clearInterval(interval)
        }, [autoClick])


        function clickingTimes() {
          setClick(click + 1)
        }
        function resetClickingTimes() {
          setClick(0)
        }
        function autoClicked() {
          setAutoClick(prev => !prev);
        }


    return (
          <div className={`flex flex-row gap-[4px] mt-[50px]`}>
            <button onClick={clickingTimes} className="btn-clicking">Clicked {click} times</button>
            <button onClick={resetClickingTimes} className="btn-clicking">Reset</button>
            <button onClick={autoClicked} className="btn-clicking">Auto click</button>
          </div>
    )

}
export default BtnClicking