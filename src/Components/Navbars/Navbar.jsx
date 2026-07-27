import React from 'react';

const Navbar = () => {
    return (
        <>
            <div className="navbar w-10/12 mx-auto">
                <div className="navbar-start">
                    <a className="btn btn-ghost text-xl">PH University
                    </a>
                </div>
                <div className="navbar-end ">
                    <ul className="flex gap-4 mr-4">
                        <li><a>Home</a></li>
                        <li><a>Faculty</a></li>
                        <li><a>Students</a></li>
                        <li><a>Contact</a></li>
                    </ul>
                </div>

                <button className="btn w-39 rounded-xl bg-blue-600 text-white">+ New Assignment</button>

            </div>
        </>
    );
};

export default Navbar;