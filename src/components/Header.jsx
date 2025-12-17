import React, { useEffect, useState } from 'react'
import {  Button, Container, Nav } from 'react-bootstrap'
import { Link } from 'react-router'


function Header() {
  const [theme, setTheme] = useState('light'); 

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  
  return (
    <>


     <div className='bg-light ' style={{height:'60px'}}>
          <Nav  className='d-flex align-items-center justify-content-between '>
              <div className='d-flex  '>
                <img src="https://thumbs.dreamstime.com/b/people-wellness-senior-woman-children-charity-orphanage-health-care-logo-people-care-logo-senior-woman-children-charity-118297662.jpg" alt="" style={{width:'50px', borderRadius:'50%'}} />
                  <h4 className='m-2'  style={{fontFamily:'Berkshire Swash', color:'black'}}>Eventure</h4>
              </div>
           
                <div style={{marginRight:'100px' }} className='rounded '>
                   <button onClick={toggleTheme} className="my-4 mt-2 m-2 btn btn-primary">
       <i className="fa-regular fa-moon fa-lg"></i>
      </button>
                  <Link to={'./login'}> 
                  <Button className='btn  btn-outline-success  my-4 mt-2 m-2' style={{color:'white'}}  type='button'>Login</Button>
                  </Link>
                    
                     <Link to={'./register'}>
                     <Button className='btn btn-outline-danger  my-4 mt-2 m-2' style={{color:'white'}} >Register</Button>
                     </Link>
                </div>
           
              </Nav>
     </div>
  
    </>
  )
}

export default Header