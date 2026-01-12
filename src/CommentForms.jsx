import { useState } from "react"

export default function CommentForms(){
    let [form, setForm] = useState({
        userName:"",
        remarks:"",
        raiting:5,
    })
    let updateInputValue=(event)=>{
        setForm((currData)=>{
            return{...currData, [event.target.name]: event.target.value};
        }); 

    }
    let updateSumit=(event)=>{
        event.preventDefault();
        console.log(form);
        setForm({
        userName:"",
        remarks:"",
        raiting:5,
        })
    }

    return(
        <div>
            <h4>Give a Comment !</h4>
            <form onSubmit={updateSumit}>
                <label htmlFor="userName">Username</label>
                <input 
                type="text" 
                placeholder="username"
                value={form.userName}
                onChange={updateInputValue}
                name="userName"
                id="userName"
                />
                <br /><br />
                <label htmlFor="remarks">Remarks</label>
                <textarea 
                value={form.remarks} 
                placeholder="add few remarks"
                name="remarks"
                id="remarks"
                onChange={updateInputValue}
                >Remarks</textarea>
                <br /><br />
                <label htmlFor="raiting">Raiting</label>
                <input 
                type="number"
                placeholder="raiting" 
                value={form.raiting}
                min={1} 
                max={5} 
                name="raiting"
                id="raiting"
                onChange={updateInputValue}
                />
                <br /><br />
                <button>Add Comment</button>
            </form>
        </div>
    )
}