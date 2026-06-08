import React from "react";
import Navbar from "./components/Navbar";
import Filter from "./components/Filter";
import Cards from "./components/Cards"
import { useState } from "react";
import { useEffect } from "react";
import { apiUrl } from "./data";
import { filterData } from "./data";
import { ToastContainer, toast } from 'react-toastify';
import Spinner from "./components/Spinner";

const App = () => {
  const[courses,setCourses]=useState(null);
  const[loading,setLoading]=useState(true);
  const[category,setCategory]=useState(filterData[0].title);
  async function fetchData(){
      setLoading(true);
      try{
        let res=await fetch(apiUrl);
        let output=await res.json();
        //save data into an variable
        setCourses(output.data);
      }
      catch(error){
        toast.error("Network Issue"); 
      }
      setLoading(false);
  }

  useEffect(()=>{
    fetchData();
  },[])
  return(
    <div className="min-h-screen flex flex-col">
      <Navbar></Navbar>
      <div className="bg-bgDark2">
        <Filter filterData={filterData} category={category} setCategory={setCategory} ></Filter>
        {loading? (<Spinner></Spinner>) : (<Cards className="w-11/12 flex flex-wrap max-w-max space-x-4 gap-y-4 mx-auto py-4 justify-center" courses={courses} category={category}></Cards>)}
      </div>
    </div>
  )
};

export default App;
