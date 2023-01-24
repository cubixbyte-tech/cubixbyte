import React, { useEffect } from 'react'
import './styles.css'
;
import { baseUrl } from '../../../services/config';
import { useState } from 'react';
import { Link, useHistory, useLocation, useParams } from "react-router-dom";
import toast, { Toaster } from 'react-hot-toast';
import { Spinner } from 'react-bootstrap';
import { DateRangePicker } from 'react-date-range';
import DateFnsUtils from "@date-io/date-fns";
import {
  MuiPickersUtilsProvider,
  KeyboardTimePicker,
  DatePicker,
} from "@material-ui/pickers";
import { Calendar, momentLocalizer } from 'react-big-calendar'
import moment from 'moment'
import { TextField } from '@material-ui/core';
const ViewHolidays = () => {
  const [getstatus,setGetStatus]=useState([]);
  const [status,setStatus]=useState()
  const [buttonLoading, setbuttonLoading] = useState(false);
  let location = useLocation();
  let params = useParams();
  const authtoken = localStorage.getItem("userToken");

  const localizer = momentLocalizer(moment)
  console.log(localizer,"local lizer")
//   const selectionRange = {
//     startDate: new Date(location?.state?.state?.Obj.start_date),
//     endDate: new Date(location?.state?.state?.Obj.end_date),
//     key: 'selection',
//   }

// const handleSelect=(ranges)=>{
//   console.log(ranges);
// }

useEffect(() => {
  setStatus(location?.state?.state?.Obj.status)
  getStatus()
}, [])


const [value,setValue]=useState()

console.log(location?.state?.state?.Obj)
// function GFG_Fun() {
//   var date = new Date();
//   var month = date.getMonth() + 1;
//   var year = date.getFullYear();
//   down.innerHTML = "Number of days in " + month
//               + "th month of the year " + year
//               +" is "+ daysInMonth(month, year);
// }

const getStatus = () => {
  fetch(`${baseUrl}/asset/leave-application-statuses`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${authtoken}`
    }
  }).then(res => res.json())
    .then((data) => {
      setGetStatus(data.payload)
    }).catch(err => {
      console.log(err)
    })
}
const handleChange=()=>{
  setbuttonLoading(true)
  fetch(`${baseUrl}/mgmt/leave-applications/${params.id}?_method=PUT`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${authtoken}`,
    },
    body:JSON.stringify({status}),
   
  })
  .then((resp) => {
    resp.json().then((res) => {
      setbuttonLoading(false)

      if (res.metadata) {
        if (res.metadata.success == true) {
          toast.success(res.metadata.message);
        }
 
        else {
          toast.error(res.metadata.message);
        }  
      }
    });
  })
}



  return (
    <>
    <Toaster />
      <div className="card-body d-flex flex-column p-0">
        <div className="row mainqui">
        <div className="col-lg-8 col-xxl-8 ">
          <div className="row m-0 rounded-top" style={{backgroundColor:"#1e1e2d"}}>
              <div className="col px-8 py-6 mr-8 d-flex justify-content-between">
                <div className="font-size-h5 font-weight-bolder text-light ">
                 Holiday Detail
                </div>
                <div className="font-size-h5 font-weight-bolder text-light ">
                
                </div>
              </div>
            </div>


 
        

 
            <div className='row'>
                <div className="card-spacer bg-white card-rounded col-md-12">
                  {/* calender part////// */}
                  <div>
                  {/* <DateRangePicker
        ranges={[selectionRange]}
        onChange={handleSelect}
      /> */}
   {/* <Calendar
      localizer={localizer}
      // events={myEventsList}
      startAccessor="start"
      endAccessor="end"
      style={{ height: 500 }}
    /> */}
 
 
    {/* <MuiPickersUtilsProvider utils={DateFnsUtils}>
    <DatePicker
  views={['year', 'month']}
  label="Year and Month"
  minDate={new Date('2012-03-01')}
  maxDate={new Date('2023-06-01')}
  value={value}
  onChange={setValue}
  renderInput={(params) => <TextField {...params} helperText={null} />}
/>
                      </MuiPickersUtilsProvider> */}

                  </div>

                   <div className="row m-0">
                <div className="col px-8 py-6 mr-8">
                <div className="font-size-sm text-muted font-weight-bold">Name:</div>
                      <div className="font-size-h6 font-weight-bolder">
                      {location?.state?.state?.Obj.type.name}
                      </div>
                    </div>
                <div className="col px-8 py-6 mr-8" style={{marginLeft:"20px"}}>
                <div className="font-size-sm text-muted font-weight-bold">Paid:</div>
                      <div className="font-size-h6 font-weight-bolder">
                      {location?.state?.state?.Obj.type.paid==false ? "Yes":"No"}
                      </div>
                    </div>
                </div>

                

                  

                  <div className="row m-0">
                    <div className="col px-8 py-6 mr-8">
                      <div className="font-size-sm text-muted font-weight-bold">
                        Start Date:
                      </div>
                      <div className="font-size-p font-weight-bolder mt-3">
                      {location?.state?.state?.Obj.start_date}
                      </div>
                    </div>
                    <div className="col px-8 py-6">
                      <div className="font-size-sm text-muted font-weight-bold">
                      End Date:
                      </div>
                      <div className="font-size-p font-weight-bolder mt-3">
                      {location?.state?.state?.Obj.end_date}
                      </div>
                    </div>
                  </div>
            

      

                <div className="row m-0">
                    <div className="col px-8 py-6 mr-8">
                    <div className="font-size-sm text-muted font-weight-bold">Note:</div>
                      <div className="font-size-p font-weight-bolder mt-3">
                      {location?.state?.state?.Obj.note}

                      </div>
                    </div>
                  </div>
          </div>
          </div>
        
          
              </div>
          <div className="col-lg-4 col-xxl-4 ">
                <div className="row userCardquri">
                  <div className="col ">
                    <div
                    
                      className="d-flex rounded-top"
                      style={{ height: "65px", minHeight: "65px",background:"#1e1e2d" }}
                    >
                            <div className="d-flex align-items-center">
                        <div className="symbol symbol-60 symbol-xxl-100 mr-5 align-self-start align-self-xxl-center">
                        </div>
                        <div>
                          <div
                            className="font-weight-bolder font-size-h5 text-light"
                          >
                         User Detail
                        
                          </div>
                        </div>
                      </div>
            
                    </div>
         
                    <div className="card-spacer bg-white rounded-bottom flex-grow-2">
                      <div className="m-0">
                      <div className="col px-8 py-0 rolequie">
                          <div className="font-size-sm text-muted font-weight-bold">
                            Name
                          </div>
                          <div className="font-size-h5 font-weight-bolder">
                          {location?.state?.state?.Obj.user.username}
                          </div>
                        </div>
                        <div className="col px-8 py-3 rolequie">
                          <div className="font-size-sm text-muted font-weight-bold">
                            Email
                          </div>
                          <div className="font-size-h5 font-weight-bolder">
                        {location?.state?.state?.Obj.user.email}
                          </div>
                        </div>
                        <div className="col px-8 py-2 rolequie">
                          <div className="font-size-sm text-muted font-weight-bold">
                          Contact
                          </div>
                          <div className="font-size-h5 font-weight-bolder">
                          {location?.state?.state?.Obj.user.contact}

                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
          <div className=' status-card'>
             <div className='headingstatus'>
               <h4>Actions</h4>
             </div>
             <div className='updatestatusmain'>
             <select
             onChange={(e)=>setStatus(e.target.value)}
              style={{ height: 38 }}
              className=""
              value={status}
              aria-label="Default select example"
            >
               {
               getstatus.map((item)=>(
                <option value={item.value}>
               { item.name}
                </option>
               ))
             
             }
             
            </select>
            <button disabled={buttonLoading} onClick={handleChange} className='updateStatusButton'>Update</button>
             </div>
          </div>
            
              </div>
        </div>


      </div>
    </>
  )
}

export default ViewHolidays