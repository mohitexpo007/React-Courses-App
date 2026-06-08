

function Filter({ filterData }){
  return(
    <div>
      {
        filterData.map((value)=>{
          return (
            <button>{value.title}</button>
          )
        })
      }
    </div>
  )
}

export default Filter;