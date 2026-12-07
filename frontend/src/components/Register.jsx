import React, { useState } from 'react'

const Register = () => {
    const [formData,setFormData]=useState({
        name:"",
        email:"",
        password:""
    })
    const handleOnChange=(e)=>{
        const name=e.target.name;
        const value=e.target.value;
        const newFormData={...formData,[name]:value};
        setFormData(newFormData);
    }
    const handleOnSubmit=(e)=>{
        e.preventDefault();
        // api call
        console.log(formData);
        alert('form submited')
        resetForm();
    }
    const resetForm=()=>{
        setFormData({
        name:"",
        email:"",
        password:""
    })
    }
  return (
    <div className="container">
        <div className="row mt-3">
            <div className="col-md-3">
            </div>
            <div className="col-md-6">
                <div className="card shadow-lg bg-dark rounded">
                    <div className="card-header">
                        <h2 className='text-center text-white'>Signup Form</h2>
                    </div>
                    <div className="card-body">
                        <form onSubmit={handleOnSubmit}>
                            <div className="form-group mb-3">
                                <label htmlFor="" className="form-label text-white">Name</label>
                                <input type="text"
                                 name='name'
                                 value={formData.name}
                                 onChange={handleOnChange}
                                 required className="form-control" />
                            </div>
                            <div className="form-group mb-3">
                                <label htmlFor="" className="form-label text-white">Email</label>
                                <input type="text" required 
                                name='email'
                                value={formData.email}
                                onChange={handleOnChange}
                                className="form-control" />
                            </div>
                            <div className="form-group mb-3">
                                <label htmlFor="" className="form-label text-white">Password</label>
                                <input type="password" 
                                name='password'
                                value={formData.password}
                                onChange={handleOnChange}
                                required className="form-control" />
                            </div>
                            <div className="form-group mb-3">
                                <button
                                 type='submit'
                                 className="btn btn-primary">Submit</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Register