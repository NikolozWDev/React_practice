import React from 'react'

const KanbanMain = () => {

    const [todoData, setTodoData] = React.useState([])
    const [progressData, setProgressData] = React.useState([])
    const [doneData, setDoneData] = React.useState([])

    function todo(event) {
        if(event.key === 'Enter') {
            if(event.target.value === '') {
                return
            }
            setTodoData([...todoData, {id: crypto.randomUUID(), text: event.target.value}])
            event.target.value = ''
        }
    }
    function progress(event) {
        if(event.key === 'Enter') {
            if(event.target.value === '') {
                return
            }
            setProgressData([...progressData, {id: crypto.randomUUID(), text: event.target.value}])
            event.target.value = ''
        }
    }
    function done(event) {
        if(event.key === 'Enter') {
            if(event.target.value === 'Enter') {
                return
            }
            setDoneData([...doneData, {id: crypto.randomUUID(), text: event.target.value}])
            event.target.value = ''
        }
    }


    return (
        <div className={`flex flex-row justify-center items-center`}>
        <div className={`flex flex-row w-[50%] border-[4px] border-black`}>
            <div className={`flex flex-col justify-between items-center gap-[18px] w-[100%] border-[1px] border-black p-[10px] h-[500px] overflow-y-auto`}>
                <div className={`flex flex-col justify-start items-center gap-[18px] w-[100%]`}>
                    <div className={`p-[10px] border-[1px] border-black text-black text-18px`}>Todo</div>
                    {
                        todoData.map((t) => (
                        <div key={t.id} className={`w-[100%] p-[16px] rounded-br-[24px] rounded-tl-[4px] rounded-bl-[24px] rounded-tr-[4px] bg-red-600 text-white text-[14px]
                        break-words`}>
                            <p>{t.text}</p>
                        </div>
                        ))
                    }
                </div>
                <input onKeyDown={todo} type='text' placeholder='write it' className={`w-[100%] py-[4px] px-[8px] border-[1px] border-black`}/>
            </div>
           <div className={`flex flex-col justify-between items-center gap-[18px] w-[100%] border-[1px] border-black p-[10px] h-[500px] overflow-y-auto`}>
                <div className={`flex flex-col justify-start items-center gap-[18px] w-[100%]`}>
                    <div className={`p-[10px] border-[1px] border-black text-black text-18px`}>Progress</div>
                    {
                        progressData.map((p) => (
                        <div key={p.id} className={`w-[100%] p-[16px] rounded-br-[24px] rounded-tl-[4px] rounded-bl-[24px] rounded-tr-[4px] bg-blue-600 text-white text-[14px]
                        break-words`}>
                            <p>{p.text}</p>
                        </div>
                        ))
                    }
                </div>
                <input onKeyDown={progress} type='text' placeholder='write it' className={`w-[100%] py-[4px] px-[8px] border-[1px] border-black`}/>
            </div>
           <div className={`flex flex-col justify-between items-center gap-[18px] w-[100%] border-[1px] border-black p-[10px] h-[500px] overflow-y-auto`}>
                <div className={`flex flex-col justify-start items-center gap-[18px] w-[100%]`}>
                    <div className={`p-[10px] border-[1px] border-black text-black text-18px`}>Done</div>
                    {
                        doneData.map((d) => (
                        <div key={d.id} className={`w-[100%] p-[16px] rounded-br-[24px] rounded-tl-[4px] rounded-bl-[24px] rounded-tr-[4px] bg-green-600 text-white text-[14px]
                        break-words`}>
                            <p>{d.text}</p>
                        </div>
                        ))
                    }
                </div>
                <input onKeyDown={done} type='text' placeholder='write it' className={`w-[100%] py-[4px] px-[8px] border-[1px] border-black`}/>
            </div>
        </div>
        </div>
    )

}
export default KanbanMain