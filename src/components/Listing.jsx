import React from 'react'

const Listing = () => {

    const userInformation = [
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
            <div className="flex flex-col justify-center items-center gap-[4px]">
                {
                userInformation.map((userInfo) => (
                    <div key={userInfo.id} className="flex flex-row justify-center items-center gap-[16px] border-[1px] border-black rounded-[8px] p-[8px]">
                        <p className={`userinfo`}>{userInfo.name}</p>
                        <p className={`userinfo`}>{userInfo.age}</p>
                        <p className={`userinfo ${userInfo.good === 'yes' ? 'userpro' : ''}`}>{userInfo.good}</p>
                    </div>
                ))
            }
            </div>
        </div>
    )

}
export default Listing