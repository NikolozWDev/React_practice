import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

    const navbarPages = [
        {
            name: 'react basics',
            link: '/',
            id: crypto.randomUUID,
        },
        {
            name: 'kanban board',
            link: '/kanban',
            id: crypto.randomUUID,
        }
    ]

    return (
        <div className={`flex flex-row justify-start items-center w-[100%] p-[20px] pl-[30px] gap-[15px] fixed bg-gray-300 border-b-[1px] border-black`}>
            {
                navbarPages.map((np) => (
                    <Link to={np.link} key={np.id}>
                        <div className={`text-[20px] font-bold text-black underline border-[2px] border-black rounded-[4px] px-[4px] py-[2px]`}>
                            {np.name}
                        </div>
                    </Link>
                ))
            }
        </div>
    )

}
export default Navbar