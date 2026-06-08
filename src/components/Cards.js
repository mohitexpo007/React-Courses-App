import { useState } from "react";
import Card from "./Card";

function Cards({courses, category}){
  
  const[likedcourses,setLikedcourses]=useState([]);
  //returns you the list of all the courses from the api response
  function getCourses(){
    if(category==="All"){
      let allCourses=[];
      Object.values(courses).forEach((array)=>{
          array.forEach((course)=>{
          allCourses.push(course)
        });
      })
      return allCourses;
    }
    else {
      return courses[category];
    }
    console.log("Category:", category);
console.log("Courses:", courses);
console.log("Selected:", courses[category]);
    
  }

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">
      {getCourses().map((course)=>{
        return(<Card key={course.id} course={course} likedcourses={likedcourses} setLikedcourses={setLikedcourses}></Card>)
      })}
    </div>
  )
  
  
}

export default Cards;