
import { useState } from "react"

export default function Form() {
    let [formData, setFormData] = useState({
        fullName: "",
        username: "",
        password:""
    })
    let inputHandler = (event) => {
        setFormData((currData) => {
            return { ...currData, [event.target.name]: event.target.value }
        })
    }
    let Submit = (event) => {
          event.preventDefault();
        console.log(formData)

        setFormData(
            {
                fullName: "",
                username: "",
                password:""
            }
        )
    }


    return (
        <><form onSubmit={Submit}>
            <label htmlFor="fullName">FullName</label>
            <input placeholder="Enter your Fullname" type="text" id="fullName" value={formData.fullName} name="fullName" onChange={inputHandler} />
            &nbsp;&nbsp;<br/>
            <label htmlFor="username">Username</label>
            <input placeholder="username" type="text" id="username" value={formData.username} name="username" onChange={inputHandler} />
            <br />
            <label htmlFor="password">Password</label>
            <input placeholder="password" type="password" id="password" value={formData.password} name="password" onChange={inputHandler} />
            &nbsp;&nbsp;<br />
            <button>Submit</button>
        </form>
        </>
    )
}