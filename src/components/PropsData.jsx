import React from 'react'
import PropsContent from './PropsContent'

const PropsData = () => {

    const propsData = [
        {
            name: 'zura',
            age: 20,
            good: 'no',
            id: crypto.randomUUID()
        },
        {
            name: 'avto',
            age: 25,
            good: 'yes',
            id: crypto.randomUUID()
        },
        {
            name: 'mekobre',
            age: 72,
            good: 'yes',
            id: crypto.randomUUID()
        },
        {
            name: 'giuli',
            age: 8,
            good: 'no',
            id: crypto.randomUUID()
        },
        {
            name: 'kakabi',
            age: 22,
            good: 'no',
            id: crypto.randomUUID()
        },
    ]

    return (
        <div>
            {
                propsData.map((proDat) => (
                    <PropsContent key={proDat.id} name={proDat.name} age={proDat.age} good={proDat.good} />
                ))
            }
        </div>
    )


}
export default PropsData