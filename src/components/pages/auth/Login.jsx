import { useState } from 'react'
import {Link} from 'react-router-dom'

const Login=()=>{

    const [formData, setFormData]=useState({
        name:"",
        email:"",
        phone:""
    })
    const [formValid,setFormValid]=useState({
        name:false,
        email:false,
        phone:false,
        isbuttonActive:false
    })

    const handleChange=(e)=>{
        const fieldName=e.target.name;
        const fieldValue=e.target.value;
        setFormData({...formData,[fieldName]:fieldValue})
        validateField(fieldName,fieldValue)
    }

    const validateField=(fieldName,fieldValue)=>{

    }


    const handleSubmit=()=>{

    }

    return(
        <div>
        <h2 className='text-center'>Login Form</h2>
        <div className='container mt-2'>
        <form className='' onSubmit={handleSubmit}>
            <div className='form-group'>
                <label className='form-label'>Name</label>
                <input className='form-control' name='name' id='name'
                onChange={handleChange} value={formData.name} type='text'/>
            </div>
            <div className='form-group'>
                <label className='form-label'>email</label>
                <input className='form-control' name='email' id='email'
                onChange={handleChange} value={formData.email} type='text'/>
            </div>
            <div className='form-group'>
                <label className='form-label'>phone</label>
                <input className='form-control' name='phone' id='phone'
                onChange={handleChange} value={formData.phone} type='number'/>
            </div>
            <div className='text-center mt-3'>
            <button className='btn btn-primary' type='submit'>Submit</button>
            </div>

        </form>
        </div>
        </div>
    )
}
export default Login