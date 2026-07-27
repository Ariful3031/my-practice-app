
import './App.css'
import { CiPlay1 } from "react-icons/ci";
import Navbar from './Components/Navbars/Navbar';
import Banner from './Components/Banner/Banner';
import AllButton from './Components/AllButton/AllButton';
import { Suspense, use, useState } from 'react';
import IssuesManagement from './Components/IssuesManagment/IssuesManagement';


const fetchIssues = async () => {
  const result = await fetch("/Data.json");
  return result.json();
};
const fetchPromise = fetchIssues();
function App() {
  const [toggleStatus, setToggleStatus] = useState("All");
  // console.log(toggleStatus)
  const fetchData = use(fetchPromise);
  // console.log(fetchData)
  const [data, setData] = useState(fetchData);

  return (
    <>
      <div className='navbar bg-base-100 shadow-sm '>
        <Navbar></Navbar>
      </div>

      <Banner data={data}></Banner>

      <div className=' w-10/12 mx-auto flex justify-end mt-12'>
        <AllButton toggleStatus={toggleStatus} setToggleStatus={setToggleStatus}></AllButton>
      </div>

      <Suspense fallback={<h1>loading...</h1>}>
        <IssuesManagement fetchData={fetchData} toggleStatus={toggleStatus} data={data} setData={setData}></IssuesManagement>
      </Suspense>


      <CiPlay1 />
    </>
  )
}

export default App
