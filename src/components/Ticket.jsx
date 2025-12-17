import React from 'react'
import { Button, Nav } from 'react-bootstrap'
import { Link } from 'react-router'




function Ticket() {
  return (
    <>
     
     
     <div className='bg-light ' style={{height:'60px'}}>
          <Nav  className='d-flex align-items-center justify-content-between '>
              <div className='d-flex  '>
                <img src="https://thumbs.dreamstime.com/b/people-wellness-senior-woman-children-charity-orphanage-health-care-logo-people-care-logo-senior-woman-children-charity-118297662.jpg" alt="" style={{width:'50px', borderRadius:'50%'}} />
                  <h4 className='m-2'  style={{fontFamily:'Berkshire Swash', color:'black'}}>Eventure</h4>
              </div>
           
                <div style={{marginRight:'100px' }} className='rounded '>
       
                 
                    
                     <Link to={'/'}>
                     <Button className='btn btn-outline-danger  my-4 mt-2 m-2' style={{color:'white'}} >LogOut</Button>
                     </Link>
                </div>
           
              </Nav>
     </div>
                
              
   <body>
      <div className='ticket d-flex align-items-center justify-content-center ' style={{minHeight:'70vh'}}>
          <div className='row shadow col-lg-3 mt-5 rounded m'>
          
             
               <div className='text-center '><br />
  
                      <div className='border border-2 '>
                          <h5>Ticket Id:</h5>
                          <h5>Name:</h5>
                          <h5>Venue</h5>
                          <hr />
                          <h5>Organiser</h5>
                          <h5>name:</h5>
                          <h5>PhoneNo:</h5>
                          <hr />
                          <h5>Attendees</h5>
                          <h5>name:</h5>
                          <h5>PhoneNo:</h5>
                      </div>
                      <br />
      
               </div>
  
          </div>
         
      </div>
      <div className='text-center '> 
          <button className='btn btn-success'>Download</button>
          </div>
  
   </body>
    

    </>
  )
}

export default Ticket