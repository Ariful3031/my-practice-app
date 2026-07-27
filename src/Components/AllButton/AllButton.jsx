import React from 'react';

const AllButton = ({ toggleStatus, setToggleStatus }) => {
    // console.log(toggleStatus)
    return (
        <div >
            <button className={`toggle-btn !border-r-0 rounded-l-lg ${toggleStatus === "All" && "!bg-purple-500 !text-white"}`} onClick={() => setToggleStatus('All')}>All</button>

            <button className={`toggle-btn !border-x-0 ${toggleStatus === "Pending" && "!bg-purple-500 !text-white"}`} onClick={() => setToggleStatus('Pending')}>Pending</button>

            <button className={`toggle-btn !border-x-0 ${toggleStatus === "Submitted" && "!bg-purple-500 !text-white"}`} onClick={() => setToggleStatus('Submitted')}>Submitted</button>

            <button className={`toggle-btn  !border-l-0 rounded-r-lg ${toggleStatus === "Reviewed" && "!bg-purple-500 !text-white"}`} onClick={() => setToggleStatus('Reviewed')}>Reviewed</button>
        </div>
    );
};

export default AllButton;