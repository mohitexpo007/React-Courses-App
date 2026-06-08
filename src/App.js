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
    <div>
      <Navbar></Navbar>
      <Filter filterData={filterData}></Filter>
      {loading? (<Spinner></Spinner>) : (<Cards courses={courses}></Cards>)}
      
    </div>
  )
};

export default App;
