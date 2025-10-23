import { useState } from "react";
import NoteForm from "./NoteForm";


function AddNoteFn(){
    const [notes,setnotes] = useState([])
    const addnote = (newnote)=>{
        setnotes((previousnot)=>[...previousnot,newnote])
    }
    return(
        <>
        <NoteForm createnote ={addnote}/>
        <NodeList notes = {notes}/>
        </>
        

    )
}
export default AddNoteFn