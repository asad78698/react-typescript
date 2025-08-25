import { useParams } from "react-router-dom"


const DeleteTask = () => {
    const {id} = useParams<{id:string|undefined}>()
    
  return (
    <div>DeleteTask</div>
  )
}

export default DeleteTask