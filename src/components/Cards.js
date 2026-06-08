import Card from "./Card";

function Cards({courses}){
  let allCourses=[];
  //returns you the list of all the courses from the api response
  function getCourses(){
    Object.values(courses).forEach((array)=>{
        array.forEach((course)=>{
        allCourses.push(course)
      });
    })
    return allCourses;
  }

  return (
    <div>
      {getCourses().map((course)=>{
        return(<Card key={course.id} course={course}></Card>)
      })}
    </div>
  )
  
  
}

export default Cards;