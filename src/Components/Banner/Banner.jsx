import React from 'react';

const Banner = ({ data }) => {
    // console.log(data)
    const pendingData = data.filter((element) => element.status === "Pending");
    const submittedData = data.filter((element) => element.status === "Submitted");
    const reviewedData = data.filter((element) => element.status === "Reviewed");
    // console.log({ pendingData, submittedData, reviewedData });
    return (
        <>
            <div className=' w-10/12 mx-auto grid grid-cols-3 gap-5 mt-12'>
                <div className='flex flex-col justify-center items-center h-52 bg-gray-600 rounded-3xl'>
                    <h1 className='text-3xl text-white font-semibold'>Pending</h1>
                    <p className='text-3xl text-white'>{pendingData.length}</p>
                </div>
                <div className='flex flex-col justify-center items-center h-52 bg-purple-500 rounded-3xl'>
                    <h1 className='text-3xl text-white font-semibold'>Submitted</h1>
                    <p className='text-3xl text-white'>{submittedData.length}</p>
                </div>
                <div className='flex flex-col justify-center items-center h-52  bg-teal-400 rounded-3xl'>
                    <h1 className='text-3xl text-white font-semibold'>Reviewed</h1>
                    <p className='text-3xl text-white'>{reviewedData.length}</p>
                </div>

            </div>
        </>
    );
};

export default Banner;