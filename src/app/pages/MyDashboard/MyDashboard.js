import React, { useState } from 'react'
import { Modal } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import './myDashboard.css'
import {MailOutlined} from '@ant-design/icons'
const MyDashboard = () => {
    const Ruser = useSelector(state => state.user.user)
   const [modal,setModal]=useState(true)
    let user;
    if (localStorage.getItem("userDetails")) {
      user = JSON.parse(localStorage.getItem("userDetails"));
    }
    function openMailbox() {
        window.open(`https://${Ruser.email}`, "_blank");
      }
  return (
    <>

{
  Ruser?.role[0].name !="admin" && !Ruser?.email_verified?
    <>

<div>
<Modal
        centered
        animation={true}
        show={modal}
        onHide={()=>setModal(false)}
        >
        <Modal.Body className="overlay overlay-block cursor-default alertmodalEmail">
            <div className='modalbackground'>

            </div>
            <div className='mainContainerofmail'>

            <div className='mailicon'>
            <MailOutlined  style={{fontSize:"5rem"}}/>
            </div>
            <div className='text-center'>
                <h4 className='mainheadingMails'>Please Verify Your Email Address</h4>
                <p>We noticed your email has not been verified. Verifying your email is an essential step to activate your account and enable various features.</p>
            </div>
            <div className='pt-2'>
                <p>The <b>Email</b> of your account is <b>{Ruser.email}</b></p>
            </div>
            <div>
                <button onClick={openMailbox} className='verfybutton'>VERIFY YOUR EMAIL ADDRESS</button>
            </div>
            </div>
        </Modal.Body>
      </Modal>
</div>

    </>
    :
    <div>
      
    </div>
}
    </>
  )
}

export default MyDashboard