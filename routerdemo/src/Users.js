import { use } from "react";
import { useParams } from "react-router-dom";   
function Users(){
    const data=useParams();
    return(
        <>
        <h1> Hello, this is User {data.id}</h1>
        </>
    )
}
export default Users;