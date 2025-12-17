import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import { Button, Card, Col, Nav, Row } from 'react-bootstrap';
import AddEvent from '../components/AddEvent';
import { Link, useNavigate } from 'react-router';
import EventCard from '../components/AdminEventCard';
import AdminEventCard from '../components/AdminEventCard';
import { viewAlleventAPI } from '../services/allAPI';
import { toast } from 'react-toastify';
import { addEventResponseContext, deleteEventResponseContext, editEventResponseContext } from '../ContextAPI/ContextAPI';
import { useContext } from 'react';



const drawerWidth = 240;


function Eventlist() {

  const [eventDetails, setEventDetails] = useState([])
  console.log(eventDetails);

  const { addResponse } = useContext(addEventResponseContext)

   const { deleteResponse } = useContext(deleteEventResponseContext)

   const {editResponse} =useContext(editEventResponseContext)

  console.log(eventDetails);


  const handleView = async () => {
    try {
      const result = await viewAlleventAPI()
      console.log(result);
      if (result.status == 200) {
        setEventDetails(result.data)


      }
      else if (result.status == 404) {
        toast.error(result.response.data)
      }
    }
    catch (err) {
      console.log(err);

    }

  }

  useEffect(() => {
    handleView()



  }, [addResponse,deleteResponse,editResponse])




  
  
  return (
    <>
   
              
    <Box sx={{ display: 'flex' }}>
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

     <div className='text-center border rounded shadow mt-2 bg-danger ' >
     <div className='mt-2'>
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
           <Link to={'/userlist'}> <button className='btn btn'>User List</button></Link><br />
            </div>
          <div className='text-center'>
           <Link to={'/bookinglist'}> <button className='btn btn'>Booking List</button></Link><br />
            </div>
          
       
         
        </List>
        <Divider />
        
      </Drawer>
      
      <Box
        component="main"
       
      >
       {/* <div className='d-flex align-items-center justify-content-between m-3'>  
        <h1 style={{fontFamily:'serif'}}>Dashboard</h1>
        <AddEvent/>
        </div> */}
        <Toolbar />
        <Typography >
         
        <AddEvent/>

        <h1 className='text-center' style={{fontFamily:'Nosifer'}}>All Events</h1>

       
                
               
       <AdminEventCard eventDetails={eventDetails} />
      
       
   

      
        </Typography>
        
       
          
      </Box>
     
    </Box>
    
    </>
  )
}

export default Eventlist



            
 