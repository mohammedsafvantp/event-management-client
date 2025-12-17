import React, { useEffect, useState } from 'react'

import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import { Button, Card, Nav } from 'react-bootstrap';
import AddEvent from '../components/AddEvent';
import { Link } from 'react-router';
import { getRegisterEventAPI } from '../services/allAPI';


const drawerWidth = 240;

function Userlist() {

  
     const [registerDetails, setRegisterDetails] = useState()
      console.log(registerDetails);
  

    const getRegisterDetails = async () => {
          try {
              const result = await getRegisterEventAPI()
              if (result) {
                  setRegisterDetails(result.data)
              }
  
  
          }
          catch (err) {
              console.log(err);
  
          }
      }
useEffect(() => {

  getRegisterDetails()
 
}, [])


  return (
    <>
   
              
   
      <Box sx={{ display: 'flex' }} >
        <CssBaseline />
       
        <Drawer
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
            },
          }}
          variant="permanent"
          anchor="left"
        >
  <div className='text-center border shadow rounded mt-2 bg-danger ' >
       <div className='mt-2 '>
           
                      <h4 className=''  style={{fontFamily:'Berkshire Swash', color:'black'}}>Eventure</h4>
       </div>
      
                </div>
        
          <Toolbar />
          <Divider />
          <List>
            
  
           <div className='text-center '> 
            <Link to={'/dashboard'}><button className='btn btn'>Dahboard</button></Link><br />
            </div>
            <div className='text-center '>
             <Link to={'/eventlist'}> <button className='btn btn'>Event List</button></Link><br />
              </div>
            <div className='text-center'>
              <Link to={'/userlist'}><button className='btn btn'>User List</button></Link><br />
              </div>
            <div className='text-center'>
              <Link to={'/bookinglist'}><button className='btn btn'>Booking List</button></Link><br />
              </div>
           
           
          </List>
          <Divider />
          
        </Drawer>
        
        <Box
          component="main" 
         
        >
          <Toolbar />
          
          <Typography  >
             
           <div className='p-3'> 
         <h1 style={{fontFamily:'Nosifer'}}>Users List</h1>
         </div>
  
  <div className=' text-center col-lg-10' style={{marginLeft:'100px'}}>
         
           
             <table className='table  mt-3 shadow ' >
           <thead className='border '>
             <tr>
              <th>si.no</th>
              <th>UserName</th>
              <th>Email</th>
             
  
            </tr>
           </thead>
          {
            registerDetails?.length> 0 ?
             registerDetails.map((pro,index)=>(
              <tbody>
            
             
               <tr>
                  <th>{index+1}</th>
                  <th>{pro.name}</th>
                  <th>{pro.email}</th>
                  {/* <th><button className='btn btn-danger'>DELETE</button></th> */}
                  
                  
  
  
  
                </tr>
           
              
            
           </tbody>
             ))
           :
           <div>sfsdfsdf</div>
          }
          </table>
          </div>
        
          </Typography>
          
      
  
            
        </Box>
       
      </Box>
      

    </>
  )
}

export default Userlist