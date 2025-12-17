
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import { Button, Card, Nav } from 'react-bootstrap';
import { Link } from 'react-router';


const drawerWidth = 240;

function Dashboard() {

  
  return (
    <>

    <Nav  className=' d-flex align-items-center justify-content-between bg-dark ' >

           <div style={{marginLeft:'320px'}}>
             <h2 style={{fontFamily:'Abril Fatface'}}>Admin</h2>
             </div>
         <div style={{marginRight:'100px'}}>
          <Link to={'/'}><button className='btn btn-danger'>Logout</button></Link>
         </div>
            
                
              </Nav>
              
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
     <div className='mt-2 '>
                    <h4 className=''  style={{fontFamily:'Berkshire Swash', color:'black'}}>Eventure</h4>
     </div>
    
              </div>
        <Toolbar />
        <Divider />
        
        <List>
          
           
         <div className='text-center '> 
         <Link to={'/dashboard'}> <button className='btn btn'>Dahboard</button></Link><br />
          </div>
          <div className='text-center '>
           <Link to={'/eventlist'}> <button className='btn btn'>Event List</button></Link><br />
            </div>
          <div className='text-center'>
           <Link to={'/userlist'}> <button className='btn btn'>User List</button></Link><br />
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
       {/* <div className='d-flex align-items-center justify-content-between m-3'>  
        <h1 style={{fontFamily:'serif'}}>Dashboard</h1>
        <AddEvent/>
        </div> */}
        <Toolbar />
        <Typography  className='ps-5'>
         <h4 className='m-2'style={{fontFamily:'Nosifer'}}>Welcome to Dashboard</h4>
          <div className='d-flex align-items-center justify-content-around'>
            
               <Card style={{ width: '18rem' }} className='m-5'>
        <Card.Body>
          <Card.Title> Upcoming Events</Card.Title>
         <div className='d-flex align-items-center justify-content-between'> 
          <Card.Subtitle className="mb-2 text-muted">5</Card.Subtitle>
         <i class="fa-solid fa-store"></i>
          </div>
          <Card.Text>
           
          </Card.Text>
        
        </Card.Body>
      </Card>
            
            
               <Card style={{ width: '18rem' }} className='m-5'>
        <Card.Body>
          <Card.Title>Total Guests</Card.Title>
         <div className='d-flex align-items-center justify-content-between'> 
          <Card.Subtitle className="mb-2 text-muted">500</Card.Subtitle>
          <i class="fa-solid fa-users"></i>
          </div>
          <Card.Text>
           
          </Card.Text>
        
        </Card.Body>
      </Card>

 <div class="card shadow p-3  m-4 " style={{width:'250px'}}>

  <div class="d-flex justify-content-between align-items-center mb-2">
    <button class="btn btn-outline-secondary btn-sm"></button>
    <h6 class="m-0">December 2025</h6>
    <button class="btn btn-outline-secondary btn-sm"></button>
  </div>

 
  <div class="row text-center  small fw-bold mb-1">
    <div class="col p-0">Sun</div>
    <div class="col p-0">Mon</div>
    <div class="col p-0">Tue</div>
    <div class="col p-0">Wed</div>
    <div class="col p-0">Thu</div>
    <div class="col p-0">Fri</div>
    <div class="col p-0">Sat</div>
  </div>

 
  <div class="row text-center  small">
 
    <div class="col p-2 t">30</div>
    <div class="col p-2">1</div>
    <div class="col p-2">2</div>
    <div class="col p-2">3</div>
    <div class="col p-2">4</div>
    <div class="col p-2">5</div>
    <div class="col p-2">6</div>

   
    <div class="col p-2">7</div>
    <div class="col p-2">8</div>
    <div class="col p-2">9</div>
    <div class="col p-2">10</div>
    <div class="col p-2">11</div>
    <div class="col p-2">12</div>
    <div class="col p-2">13</div>

    <div class="col p-2">14</div>
    <div class="col p-2">15</div>
    <div class="col p-2">16</div>
    <div class="col p-2">17</div>
    <div class="col p-2">18</div>
    <div class="col p-2">19</div>
    <div class="col p-2">20</div>

   
    <div class="col p-2">21</div>
    <div class="col p-2">22</div>
    <div class="col p-2">23</div>
    <div class="col p-2">24</div>
    <div class="col p-2 fw-bold text-danger">25</div>
    <div class="col p-2">26</div>
    <div class="col p-2">27</div>

   
    <div class="col p-2">28</div>
    <div class="col p-2">29</div>
   
  </div>
</div>
   
          </div>
          
        </Typography>

        <div className='ps-5'>
          <div className='m-2'>
            <h5 style={{fontFamily:'Nosifer'}}>Reviews</h5>
            </div><br />
        <div className='d-flex align-items-center justify-content-around'>
          
           <Card style={{ width: '18rem' }}>
        <Card.Body>
          <Card.Title className='text-center fw-bold'>JOAHN</Card.Title>
          <Card.Text className='text-center' style={{textAlign:'justify'}}>
           A promising and reliable for event hosting platform for event hosting and managing smooth rollout of entry passess.very much impressed <br />
           <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
              <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                  <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                   <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
          </Card.Text>
         
        </Card.Body>
      </Card>
  
        
         
    
  
         <Card style={{ width: '18rem' }}>
        <Card.Body>
          <Card.Title className='text-center'>ARJUN</Card.Title>
          
          <Card.Text className='text-center'>
        Event management review systems are platforms with features like registration, budgeting, and attendee engagement <br />
        <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
              <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                  <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
          </Card.Text>
         
        </Card.Body>
      </Card>
      
  
       <Card style={{ width: '18rem' }}>
        <Card.Body>
          <Card.Title className='text-center'>NASEEF</Card.Title>
          <Card.Text className='text-center'>
           which offers robust marketing and management tools. Other popular choices are vFairs, specializing in virtual events, and Eventbrite, known for ticketing. <br />
            <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
              <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                  <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                    <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
          </Card.Text>
        
        </Card.Body>
      </Card>
           
        </div>
        </div>
          
      </Box>
     
    </Box>
    
  
    </>
  )
}

export default Dashboard