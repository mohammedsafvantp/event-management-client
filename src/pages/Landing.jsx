import { Stack } from '@mui/material'
import React, { useState } from 'react'
import { Button, Card, Modal, Nav } from 'react-bootstrap'
import { Link } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'


function Landing() {
  const [show, setShow] = useState(false);
  
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
  return (
    <>
<Header/>
      <div className='d-flex align-items-center justify-content-between'>

        <div className='m-5'>
          <h1 style={{ fontFamily: 'Nosifer', color: '' }}>Eventure Your Event <br /> Management <br /> Revolution</h1><br />
          <h5 style={{ fontFamily: 'Girasso' }}>Plan organize and Exicute Stunning Events with our all- <br />in-oneplatform .Form guet Management to vendoor <br /> coordination - we'ave got your covered</h5>
          <Link to={'/ticket'}> <Button className='btn btn bg-info' style={{ fontFamily: 'Fredericka the Great' }}>Create Your Event Today <i class="fa-solid fa-arrow-right"></i> </Button></Link>
          <Button onClick={handleShow} className='m-3' style={{ fontFamily: 'Berkshire Swash' }}>Live Demo</Button>
        </div>
        <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Demo</Modal.Title>
        </Modal.Header>
        <Modal.Body>
         
      <iframe className='w-100 autoplay '  style={{height:'300px'}} src="https://www.youtube.com/embed/Wf2LqaMkPI4?si=6TJDdvyYqbumTpa8" title="The Event Promo ( After Effects Template ) ★ AE Templates" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share " referrerpolicy="strict-origin-when-cross-origin" allowfullscreen ></iframe>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" className='btn-danger' onClick={handleClose}>
            Close
          </Button>
      
        </Modal.Footer>
      </Modal>

        <div className='col-lg-6 '>
          <div >
            <img   className='m-5 rounded' src="https://cdn.dribbble.com/userupload/14512947/file/original-eeec5b2c55413b14d6c00e9dfa99b6ed.png?resize=1504x1128&vertical=center" alt="" style={{ width: '600px'}} />

          </div>

        </div>


      </div><br /><br /><br />

      <div >
        <h1 className='text-center' style={{ fontFamily: 'Jacques Francois Shadow', color: 'red' }}>Everithing You Need To Create <br /> Amazing Events</h1>
        <h4 className='text-center m-4' style={{ fontFamily: 'dancing script' }}>Our comprehencive platform offers all the tools you need to plan,manage and exicute <br /> successfull event of any size</h4>

      </div><br />
      <div className='container d-flex align-items-center justify-content-center '>


        <Card style={{ width: '22rem' }} className='m-3 ' >
          <Card.Body>
            <Card.Title><i class="fa-solid fa-calendar"></i></Card.Title>
            <Card.Subtitle className="mb-2  text-warning " style={{  fontFamily:'DM Serif Text' }}>Event Creation Wizard</Card.Subtitle>
            <Card.Text style={{ textAlign: 'justify' , fontFamily:'Roboto Slab'}}>
              Create Beautifull events in Minutes with Our step-by-step wizard From basic details to complex timelines
            </Card.Text>
          </Card.Body>
        </Card>


        <Card style={{ width: '22rem' }} className='m-3 ' >
          <Card.Body >
            <Card.Title ><i class="fa-solid fa-users-line"></i></Card.Title>
            <Card.Subtitle className="mb-2  text-warning" style={{  fontFamily:'DM Serif Text' }}>Guest Management</Card.Subtitle>
            <Card.Text style={{ textAlign: 'justify' , fontFamily:'Roboto Slab'}}>
              Manage Invitations,track RSVPs and assign seating with our initiative guest management system
            </Card.Text>
          </Card.Body>
        </Card>


        <Card style={{ width: '22rem' }} className='m-3 '>
          <Card.Body>
            <Card.Title><i class="fa-solid fa-store"></i></Card.Title>
            <Card.Subtitle className="mb-2  text-warning" style={{  fontFamily:'DM Serif Text' }}>Vendor MarketPlace</Card.Subtitle>
            <Card.Text style={{ textAlign: 'justify' , fontFamily:'Roboto Slab'}}>
              Find and Book trusted Vendor for your event,Read review and get qoutes all in one place
            </Card.Text>
          </Card.Body>
        </Card>


      </div>

      <div className='container d-flex align-items-center justify-content-center'>
        <Card style={{ width: '22rem' }} className='m-3 '>
          <Card.Body>
            <Card.Title><i class="fa-solid fa-dollar-sign"></i></Card.Title>
            <Card.Subtitle className="mb-2  text-warning" style={{  fontFamily:'DM Serif Text' }}>Budget Planning</Card.Subtitle>
            <Card.Text style={{ textAlign: 'justify' , fontFamily:'Roboto Slab'}}>
              Budgeting in event management is the process of creating a financial plan that estimates all expenses and potential income
            </Card.Text>
          </Card.Body>
        </Card>


        <Card style={{ width: '22rem' }} className='m-3 '>
          <Card.Body>
            <Card.Title><i class="fa-solid fa-share-nodes"></i></Card.Title>
            <Card.Subtitle className="mb-2  text-warning"  style={{  fontFamily:'DM Serif Text' }}>Promotion Tools</Card.Subtitle>
            <Card.Text style={{ textAlign: 'justify' , fontFamily:'Roboto Slab'}}>
              All-in-one platforms like Eventbrite and Cvent, social media schedulers such as Hootsuite and Buffer, email marketing tools
            </Card.Text>

          </Card.Body>
        </Card>


        <Card style={{ width: '22rem' }} className='m-3 '>
          <Card.Body>
            <Card.Title><i class="fa-solid fa-clock"></i></Card.Title>
            <Card.Subtitle className="mb-2  text-warning" style={{  fontFamily:'DM Serif Text' }}>Timeline Management</Card.Subtitle>
            <Card.Text style={{ textAlign: 'justify', fontFamily:'Roboto Slab' }}>
              A chronological checklist that breaks down all the steps involved in planning an event, from initial concept to post-event evaluation.
            </Card.Text>

          </Card.Body>
        </Card>


      </div><br /><br /><br /><br />

      <marquee>
        <div className='container d-flex align-items-center justify-content-center '>
          <Card style={{ width: '18rem' }} className='m-3'>
            <Card.Img variant="top" src="https://thumbs.dreamstime.com/b/vibrant-new-year-s-eve-party-spectacular-laser-show-get-ready-to-celebrate-style-image-featuring-multiple-292649526.jpg" />
            <Card.Body>
              <Card.Title className='text-center fw-bold' style={{fontFamily:'Gravitas One' }}>Events</Card.Title>
              <Card.Text>
               
              </Card.Text>
  
            </Card.Body>
          </Card>
          <Card style={{ width: '18rem' }} className='m-3'>
            <Card.Img variant="top" src="https://images.stockcake.com/public/2/4/3/24342627-479a-477b-9b4b-a4f13842808f_medium/vibrant-trade-show-stockcake.jpg" />
            <Card.Body>
              <Card.Title className='text-center fw-bold'  style={{fontFamily:'Gravitas One'}}>Exhibition</Card.Title>
              <Card.Text>
              
              </Card.Text>
  
            </Card.Body>
          </Card>
          <Card style={{ width: '18rem' }} className='m-3'>
            <Card.Img variant="top" src="https://blog.exoptions.com/hubfs/tradeshow_experiential-marketing_brand-activation.jpg" />
            <Card.Body>
              <Card.Title className='text-center fw-bold'  style={{fontFamily:'Gravitas One'}}>Brand Activation</Card.Title>
              <Card.Text>
               
              </Card.Text>
  
            </Card.Body>
          </Card>
        </div>
      </marquee><br /><br /><br /><br />
    
     <div className='border shadow m-4 rounded' >
        <div>
          <h2 className='text-center fw-bold' style={{fontFamily:'Roboto Slab'}}>Join Our Comunity</h2>
          </div><br />
       <div >
         <h5 className='text-center' style={{fontFamily:'Kaushan Script'}}>EventHub is more than just an event platform - it's a community of passionate students, innovative thinkers, and <br /> future leaders. Connect with like-minded peers, discover new interests, and build lasting relationships that will <br /> shape your college experience</h5><br />
  
        <div className='d-flex align-items-center justify-content-around '>
          <div>
             <h1 className=' text-info text-center' style={{fontFamily:'Girassol'}}>5000+</h1>
             <h4 style={{fontFamily:'Girassol'}}>active events</h4>
            
          </div>
           <div>
            <h1 className='fw-bold text-info text-center' style={{fontFamily:'Girassol'}}>150+</h1>
            <h4 style={{fontFamily:'Girassol'}}>Event Monthly</h4>
            </div>
          <div>
             <h1 className='fw-bold text-info text-center' style={{fontFamily:'Girassol'}}>95%</h1>
             <h4 style={{fontFamily:'Girassol'}}>Satisfication Rate</h4>
             </div>
    
        </div>
         </div>
     </div><br />
<div className='d-flex align-items-center justify-content-around '>
  <div >
    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4016727.033476322!2d73.49602153006171!3d10.533316397034037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0812ffd49cf55b%3A0x64bd90fbed387c99!2sKerala!5e0!3m2!1sen!2sin!4v1763362337409!5m2!1sen!2sin" style={{width:'900px', height:'600px'}} className='p-5 shadow'></iframe>
    </div>
    <div className='col-lg-4  '>
      <h1 style={{fontFamily:'Great Vibes'}} className='text-center'>Explore More Events</h1><br />
    <h4 style={{fontFamily:'Cookie'}}>We love talking events. Contact one of the Eventures Team Members to discuss your event today.
Provide a short brief of your requirement and we’ll be in touch to discuss your plan and other details and send you a proposal with creative design concepts, suggestions OR venue options.</h4>
    </div>
</div><br /> <br />
    
<Footer/>


  


    </>
  )
}

export default Landing



