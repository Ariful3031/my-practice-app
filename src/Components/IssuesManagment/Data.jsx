import React from 'react';

const Data = ({ datum, data, setData }) => {
    // console.log(datum)
    const handleClick = () => {
        // console.log("clicked button");
        const currentData = data.find(element => element.ticketId === datum.ticketId);
        if (currentData.status == "Pending") {
            currentData.status = "Submitted"
        } else if (currentData.status === "Submitted") {
            currentData.status = "Reviewed"
        }
        // console.log(currentData);
        const removeData = data.filter(elem => elem.ticketId !== datum.ticketId);
        // console.log(removeData)
        setData([currentData, ...removeData])
    }
    return (
        <>
            <div onClick={() => handleClick()} className='bg-gray-100 p-3 rounded-lg'>
                <div>
                    <img className='w-15 h-15 rounded-full' src={datum.userImg} alt="" />
                    <h2>{datum.requestedBy}</h2>
                    <div className='flex justify-between'>
                        <h1 className='font-bold'>{datum.subject}</h1>
                        <div className='flex gap-2'>
                            <button className={`text-white4 ${datum.priority === "High" ? "bg-red-100 text-red-500" : datum.priority === "Medium" ? "bg-yellow-100 text-yellow-500" : "bg-green-100 text-green-500"} px-1 rounded-sm border-0 shadow-sm h-6`}>{datum.priority}</button>
                            <button className={`px-1 rounded-sm border-0 shadow-sm h-6 ${datum.status === "Pending" ? "bg-red-100 text-red-500" : datum.status === "Submitted" ? "bg-yellow-100 text-yellow-500" : "bg-green-100 text-green-500"}`}>{datum.status}</button>
                        </div>
                    </div>
                    <p>{datum.description}</p>
                </div>

            </div>
        </>
    );
};

export default Data;