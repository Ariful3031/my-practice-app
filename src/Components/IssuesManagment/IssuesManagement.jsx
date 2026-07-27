// import React, { use } from 'react';
import Data from './Data';

const IssuesManagement = ({ fetchData, toggleStatus, data, setData }) => {
    // const fetchData = use(fetchPromise);
    // console.log(fetchData)

    const filterFetchData = toggleStatus === "All" ? fetchData : fetchData.filter(element => element.status === toggleStatus);
    // console.log(filterFetchData)
    return (
        <>

            <div className='w-10/12 mx-auto'>
                {filterFetchData.length === 0 ? <h1 className='text-center text-3xl font-bold text-purple-500'>No data</h1> :
                    <div className='grid grid-cols-3 gap-5 my-12'>
                        {
                            filterFetchData.map((datum, index) => <Data key={index} datum={datum} data={data} setData={setData}></Data>)
                        }
                    </div>
                }
            </div>
        </>
    );
};

export default IssuesManagement;