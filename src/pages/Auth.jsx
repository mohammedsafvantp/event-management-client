import React, { useContext, useState } from 'react'
import { Button, Col, Form, Row } from 'react-bootstrap'
import { Link } from 'react-router'
import { toast } from 'react-toastify'
import { loginAPI, registerAPI } from '../services/allAPI'
import { useNavigate } from 'react-router-dom'




function Auth({insideRegister}) {

  const navigate = useNavigate()

 

    const [userDetails, setUserDetails] = useState({ name: "", email: "", password: "" })
    console.log(userDetails);


    const handleRegister = async () => {
        try {
            const result = await registerAPI(userDetails)
            console.log(result);
            if (result.status == 200) {
                toast.success("Registered Succesfully , Please Login to explore!")
                navigate('/login')
                setUserDetails({ name: "", email: "", password: "" })
            }
            else if (result.status == 403) {
                toast.warning(result.response.data)
            }
        } catch (err) {
            console.log(err);

        }

    }

      const handleLogin = async () => {
        try {
            const result = await loginAPI(userDetails)
            console.log(result);
            if (result.status == 200) {
                sessionStorage.setItem("token", result.data.token)
                sessionStorage.setItem("user", JSON.stringify(result.data.user))
               
                const user = JSON.parse(sessionStorage.getItem("user"))
                if (user.role == "admin") {                 
                    navigate('/dashboard')
                    window.location.reload();
                   

                }
                else if (user.role == "user") {
                    navigate('/home')
                    window.location.reload();
                    

                }
                else {
                    navigate('/')
                    toast.error("Please login again !!!")
                }
            }
            else {
                if (result.status == 404) {
                    toast.error(result.response.data)
                }
            }

        }
        catch (err) {
            console.log(err);

        }

    }


  return (
    <>
    
   <div className='min-h-screen bg-[url("https://wallup.net/wp-content/uploads/2017/11/10/333568-simple-dark-simple_background-texture-black_background.jpg")] bg-cover'>
      <div className='d-flex align-items-center justify-content-center ' style={{minHeight:'90vh'}}>
        <div className='shadow col-lg-4 rounded ' >
        
     
        
           
            
               <h2 style={{fontFamily:"Rubik Wet Paint"}} className='text-danger text-center'>Eventure</h2>
             <h4 style={{color:'white', fontFamily:'monospace'}} className='text-center'>Sign {insideRegister ? 'Up' :'In'} To Your Account</h4>
            
             <div className='m-3 shadow  rounded' style={{backgroundColor:'white'}}><br />
              
              {   
              insideRegister &&
              
    
               <div className=" m-4  " >
            
            <input className='form-control ' value={userDetails.name} onChange={(e) => setUserDetails({ ...userDetails, name: e.target.value })}  type="" placeholder="Enter Name" />
          </div>}  
          <div className=" m-4" >
            
            <input className='form-control' value={userDetails.email} onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })}  type="" placeholder="Enter email" />
          </div>
          <div className=" m-4">
            
            <input className='form-control'  value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })}  type="" placeholder="Enter Password" />
          </div>
       
                
    
               <div className='me-5 m-4'>
               {  
    
                insideRegister?
                <button onClick={handleRegister} className='btn btn w-100  bg-success m-2 fw-bold' style={{color:'black'}}>Register</button>:
                  <button onClick={handleLogin} className='btn btn w-100   bg-success m-2 fw-bold' style={{color:'black'}}>Login</button>
    }
               </div>
                {
                  insideRegister?
                  <p className='mt-2 text-center ' style={{color:'black'}}>Already have an account? <Link to={'/login'} style={{color:'green'}}> Login</Link></p>:
                 <p className='mt-2 text-center' style={{color:'black'}}>Don't  have an account? <Link to={'/register'}  style={{color:'green'}}>Register</Link></p>}
    
               
         
         </div> 
          
        </div>
           
    
          
             </div>
       
   </div>

    
    </>
  )
}

export default Auth