import React, { useState } from 'react'

const Login = () => {
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const handleOnSubmit=(e)=>{
        e.preventDefault();
        alert("login success");
        console.log({email,password});
        setEmail("");
        setPassword("");

    }
  return (
    <div className="container">
        <div className="row mt-3">
            <div className="col-md-3">
            </div>
            <div className="col-md-6">
                <div className="card shadow-lg bg-dark rounded">
                    <div className="card-header">
                        <h2 className='text-center text-white'>Login Form</h2>
                    </div>
                    <div className="card-body">
                        <form onSubmit={handleOnSubmit}>
                            <div className="form-group mb-3">
                                <label htmlFor="" className="form-label text-white">Email</label>
                                <input type="text"
                                 value={email}
                                 onChange={(e)=>setEmail(e.target.value)}
                                 required className="form-control" />
                            </div>
                            <div className="form-group mb-3">
                                <label htmlFor="" className="form-label text-white">Password</label>
                                <input type="password"
                                value={password}
                                onChange={(e)=>setPassword(e.target.value)}
                                 required className="form-control" />
                            </div>
                            <div className="form-group mb-3">
                                <button 
                                type='submit'
                                className="btn btn-success">Login</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Login