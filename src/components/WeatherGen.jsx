import React from 'react'

const WeatherGen = (props) => {

    return (
        <div className={`mt-[50px]`}>
            <p className="text-[22px] font-bold decoration-wavy">
                {
                props.temp < 10 ? (
                    <span>its cold day</span>
                ) : props.temp > 10 && props.temp < 20 ? (
                    <span>its normal day</span>
                ) : (
                    <span>its hot day</span>
                )
                }
            </p>
            <p className={`text-blue-600 text-[16px] underline`}>
                {
                props.isLogged && props.isAdmin ? (
                    <span>Hello Admin</span>
                ) : props.isLogged && !props.isAdmin ? (
                    <span>Hello User</span>
                ) : (
                    <span>You should need to register</span>
                )
                }
            </p>
        </div>
    )

}
export default WeatherGen