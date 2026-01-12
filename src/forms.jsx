import { useState } from "react";


export default function Form(){
    let [formData, setFormData] = useState({
        fullName: "",
        userName: "",
        password:"",
    });
    let HandleInputData = (event)=>{
        setFormData((currData)=>{
            return{...currData, [event.target.name]: event.target.value};
        }

        )
    }
    let handleSumit =(event)=>{
        event.preventDefault();
        console.log(formData);
        setFormData({
            fullName:"",
            userName:"",
            password:"",
        })
    }


    return (
        <form onSubmit={handleSumit}>
            <label htmlFor="fullName">Full Name &nbsp;</label> 
            <input type="text" 
            placeholder="enter your fullname" 
            value={formData.fullName} 
            onChange={HandleInputData} 
            id="fullName"
            name="fullName"
            />
            <br /> <br />
            <label htmlFor="userName">user Name &nbsp;</label> 
            <input type="text" 
            placeholder="enter your username" 
            value={formData.userName} 
            onChange={HandleInputData} 
            id="userName"
            name="userName"
            />
            <br /> <br />
            <label htmlFor="password">  Password &nbsp;</label> 
            <input type="password" 
            placeholder="enter your password" 
            value={formData.password} 
            onChange={HandleInputData} 
            name="password"
            />
            <br /> <br />
            <button>sumit</button>
            
        </form>
    )
}