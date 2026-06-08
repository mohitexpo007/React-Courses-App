import { FcLike } from "react-icons/fc";


function Card({course}){
  return(
    <div>
      <div>
        <img src={course.image.url}></img>
        <div>
          <button>
            <FcLike></FcLike>
          </button>
        </div>
        
      </div>
      <div>
        <p>{course.title}</p>
        <p>{course.description}</p>
      </div>
      
      
    </div>
  )
}

export default Card;