import React from 'react'
import PropsData from './PropsData'

const PropsContent = (props) => {

    
    return (
        <div>
            <div>
                <p>{props.name}</p>
                <p>{props.age}</p>
                <p>{props.good}</p>
            </div>
        </div>
    )

}
export default PropsContent