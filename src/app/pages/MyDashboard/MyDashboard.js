import React, { useState } from 'react'
import { Modal } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import './myDashboard.css'
import {MailOutlined} from '@ant-design/icons'
import { baseUrl } from '../../../services/config';
import { useEffect } from 'react';
import {UserSwitchOutlined} from '@ant-design/icons'
import {Link} from 'react-router-dom'
// import CountUp from 'react-countup';
const MyDashboard = () => {
  const [users,setUsers]=useState(0)
  const [holidayGroups,setHolidayGroups]=useState(0)
  const [groupList,setGroupList]=useState(0)
  const [departmentList,setDepartmentList]=useState(0)
  const [pendingList,setPendingList]=useState(0)
    const Ruser = useSelector(state => state.user.user)
   const [modal,setModal]=useState(true)
    let user;
    if (localStorage.getItem("userDetails")) {
      user = JSON.parse(localStorage.getItem("userDetails"));
    }
    function openMailbox() {
        window.open(`https://${Ruser.email}`, "_blank");
      }
      const authtoken = localStorage.getItem("userToken");

useEffect(() => {
  getUserlst()
  getHolidayGroups()
  getRotaGroups()
  getDepatments()
  pendingLeaves()
}, [])


      const getUserlst = () => {
        fetch(`${baseUrl}/mgmt/users`, {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${authtoken}`,
          },
        })
          .then((res) => res.json())
          .then((data) => {
            setUsers(data?.payload?.length)
          })
          .catch((err) => {
            console.log(err);
          });
      };
      const getHolidayGroups = () => {
        fetch(`${baseUrl}/mgmt/leave-groups`, {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${authtoken}`,
          },
        })
          .then((res) => res.json())
          .then((data) => {
            setHolidayGroups(data?.payload?.length)
          })
          .catch((err) => {
            console.log(err);
          });
      };
      
    const getRotaGroups = () => {
      fetch(`${baseUrl}/mgmt/rotas`, {
          method: "GET",
          headers: {
              Authorization: `Bearer ${authtoken}`,
          }
      }).then((res) => res.json().then((data) => {
        setGroupList(data?.payload?.length)
      })).catch(err => {
          console.log(err)
      })


  }
  const getDepatments = () => {
    fetch(`${baseUrl}/mgmt/departments`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${authtoken}`,
        }
    }).then((res) => res.json().then((data) => {
      setDepartmentList(data?.payload?.length)
    })).catch(err => {
    })


}
  const pendingLeaves = () => {
    fetch(`${baseUrl}/mgmt/pending-leave-applications`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${authtoken}`,
        }
    }).then((res) => res.json().then((data) => {
      setPendingList(data?.payload?.length)
    })).catch(err => {
    })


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
    Ruser?.role[0].name =="admin"?
    <div>
      <div id="">
  <div class="container pt-5">
    <div class="row align-items-stretch">
      <div class="c-dashboardInfo col-lg-3 col-md-6">
      <Link to="/users">
        <div class="wrapder">
        {/* <div>
           <UserSwitchOutlined/>
           </div> */}
          <h4 class="heading heading5 hind-font medium-font-weight c-dashboardInfo__title">Total Users<svg
              class="MuiSvgIcon-root-19" focusable="false" viewBox="0 0 24 24" aria-hidden="true" role="presentation">
              <path fill="none" d="M0 0h24v24H0z"></path>
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z">
              </path>
            </svg></h4>
          
            <span class="hind-font caption-12 c-dashboardInfo__count">
              {/* <CountUp
              end={users}
              duration={2}
              /> */}
            </span>
        </div>
      </Link>
      </div>
     
      <div class="c-dashboardInfo col-lg-3 col-md-6">
      <Link to="/holidaygroups">

        <div class="wrapder">
          <h4 class="heading heading5 hind-font medium-font-weight c-dashboardInfo__title">Holiday Groups<svg
              class="MuiSvgIcon-root-19" focusable="false" viewBox="0 0 24 24" aria-hidden="true" role="presentation">
              <path fill="none" d="M0 0h24v24H0z"></path>
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z">
              </path>
            </svg></h4><span class="hind-font caption-12 c-dashboardInfo__count">
            {/* <CountUp
              end={holidayGroups}
              duration={2}
              /> */}
              </span>
        </div>
        </Link>

      </div>
      <div class="c-dashboardInfo col-lg-3 col-md-6">
      <Link to="/rota-groups">
        <div class="wrapder">
          <h4 class="heading heading5 hind-font medium-font-weight c-dashboardInfo__title">Rota Planners<svg
              class="MuiSvgIcon-root-19" focusable="false" viewBox="0 0 24 24" aria-hidden="true" role="presentation">
              <path fill="none" d="M0 0h24v24H0z"></path>
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z">
              </path>
            </svg></h4><span class="hind-font caption-12 c-dashboardInfo__count">
            {/* <CountUp
              end={groupList}
              duration={2}
              /> */}
              </span>
        </div>
        </Link>

      </div>
      <div class="c-dashboardInfo col-lg-3 col-md-6">
      <Link to="/department">
        <div class="wrapder">
          <h4 class="heading heading5 hind-font medium-font-weight c-dashboardInfo__title">Departments<svg
              class="MuiSvgIcon-root-19" focusable="false" viewBox="0 0 24 24" aria-hidden="true" role="presentation">
              <path fill="none" d="M0 0h24v24H0z"></path>
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z">
              </path>
            </svg></h4><span class="hind-font caption-12 c-dashboardInfo__count">
            {/* <CountUp
              end={departmentList}
              duration={2}
              /> */}
            </span>
        </div>
        </Link>
      </div>
      <div class="c-dashboardInfo col-lg-3 col-md-6">
      <Link to="/holidaygroups">
        <div class="wrapder">
          <h4 class="heading heading5 hind-font medium-font-weight c-dashboardInfo__title">Pending Leaves<svg
              class="MuiSvgIcon-root-19" focusable="false" viewBox="0 0 24 24" aria-hidden="true" role="presentation">
              <path fill="none" d="M0 0h24v24H0z"></path>
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z">
              </path>
            </svg></h4><span class="hind-font caption-12 c-dashboardInfo__count">
            {/* <CountUp
              end={pendingList}
              duration={2}
              /> */}
            </span>
        </div>
        </Link>
      </div>
    </div>
  </div>
</div>
    </div>:
    null
}
    </>
  )
}

export default MyDashboard