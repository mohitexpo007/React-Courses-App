import { FcLike } from "react-icons/fc";
import {  toast } from 'react-toastify';
import { FcLikePlaceholder } from "react-icons/fc";


function Card({course,likedcourses,setLikedcourses}){
  function likehandeler(){
    if(likedcourses.includes(course.id)){
      setLikedcourses((prev)=>{
          return prev.filter((cid) =>
            (cid!==course.id)
          )
      })
      toast.warning("Removed From Liked")
    }
    else{
      if(likedcourses.length==0){
        setLikedcourses([course.id]);
      }
      else{
        setLikedcourses((prev)=>[...prev,course.id]);
      }
      toast.success("Added to Liked")
    }
  }
  return(
    <div className="w-[300px] bg-bgDark 
    bg-opacity-90 rounded-md overflow-hidden">
      <div className="relative">
        <img src={course.image.url}></img>
        <div className="w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-3 grid place-items-center">
          <button onClick={likehandeler}>
            
            {likedcourses.includes(course.id) ? (<FcLike fontSize="1.8rem"> </FcLike>) : (<FcLikePlaceholder fontSize="1.8rem"/>)}
          </button>
          
        </div>
      </div>
      <div>
        <p className="text-white font-semibold text-lg leading-6">{course.title}</p>
        <p className="mt-2 text-white">{
        course.description.length>100?
        course.description.substr(0,100)+'...':
        course.description}
        </p>
      </div>
      
      
    </div>
  )
}

export default Card;