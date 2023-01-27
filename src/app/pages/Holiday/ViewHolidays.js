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
  DatePicker
} from "@material-ui/pickers";
import { Calendar, momentLocalizer } from 'react-big-calendar'
import moment from 'moment'
import { Paper, TextField } from '@material-ui/core';
const ViewHolidays = () => {
  const [getstatus, setGetStatus] = useState([]);
  const [status, setStatus] = useState()
  const [buttonLoading, setbuttonLoading] = useState(false);
  let location = useLocation();
  let params = useParams();
  const authtoken = localStorage.getItem("userToken");
  console.log(location?.state?.state?.Obj)
  const localizer = momentLocalizer(moment)
 const [filterMonth,setfilterMonth]=useState("")
 const [filterYear,setfilterYear]=useState("")
  useEffect(() => {
    getStatus()
  }, [])


  const [value, setValue] = useState()

  const { id } = params
  const { Obj } = location.state.state

const [chapi,setChapi]=useState(true)


  useEffect(() => {
    getLeaveDetails()
  }, [])


  const getLeaveDetails = () => {
    fetch(`${baseUrl}/mgmt/leave-applications/${id}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${authtoken}`
      }
    }).then(res => res.json())
      .then((data) => {
        console.log(data.payload)
      }).catch(err => {
        console.log(err)
      })
  }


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
  const handleChange = () => {
    setbuttonLoading(true)
    fetch(`${baseUrl}/mgmt/leave-applications/${params.id}?_method=PUT`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${authtoken}`,
      },
      body: JSON.stringify({ status }),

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
  const dataSearch = location?.state?.state?.Obj?.leave_applications?.filter((item) => {
    // console.log("start date month", moment(item.start_date, "YYYY-MM-DD").year())
    let startMonth = moment(item.start_date, "YYYY-MM-DD").month() + 1
    let endMonth = moment(item.end_date, "YYYY-MM-DD").month() + 1
    let startYear = moment(item.start_date, "YYYY-MM-DD").year()
    let endYear = moment(item.start_date, "YYYY-MM-DD").year()
    if (filterMonth != '' && filterYear != '') {
        if (startMonth.toString() == filterMonth && startYear.toString() == filterYear) {
            // console.log("search filter in if 1", item)
            return item
        }
        else if (endMonth.toString() == filterMonth && endYear.toString() == filterYear) {
            // console.log("search filter in if 2", item)
            return item
        }
    }
    else {
        // console.log("search filter in else", item)
        return item
    }
})

  return (
    <>
      <Toaster />

       <div className=''>
       <div className='row' style={{paddingBottom:"20px",paddingTop:"10px"}}>
         <div className='col-md-3'>
        {chapi?  <div style={{position:"absolute",backgroundColor:"#F0F0F0",height:"18px",width:"90px",top:"20px",zIndex:1}}>

          </div>:null}
         <MuiPickersUtilsProvider utils={DateFnsUtils}>
              <DatePicker
               
                views={["year", "month"]}
                label="Year and Month"
                value={value}
                onChange={(dateee) => {
                  setValue(dateee)
                  setChapi(false)
                  console.log("date===>", dateee);
                  let year = new Date(dateee).getFullYear();
                  let month = new Date(dateee).getMonth()+1;
                  setfilterMonth(month)
                  setfilterYear(year)
                }}
                renderInput={(params) => (
                  <TextField {...params} helperText={null} />
                )}
              />
            </MuiPickersUtilsProvider>
         </div>
       </div>
       </div>
      <div className='row'>
      <div className="col-md-8 m-0 rounded-top" style={{ backgroundColor: "#1e1e2d" }}>
            <div style={{paddingTop:"20px",paddingBottom:"20px"}} className="col-md-12  d-flex justify-content-between">
              <div className="font-size-h5 font-weight-bolder text-light ">
                Holiday Detail
              </div>

            </div>
          </div>


      </div>
      <div  className="card-body row  p-0">
        <div className='col-md-8'>
       {
       dataSearch.length>0? dataSearch.map((item)=>(
        <div className="row mainqui mt-5">
          <div className="col-lg-12 col-xxl-12 ">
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
                    {item.type.name}
                  </div>
                </div>
                <div className="col px-8 py-6 mr-8" style={{ marginLeft: "20px" }}>
                  <div className="font-size-sm text-muted font-weight-bold">Status:</div>
                  <div className="font-size-h6 font-weight-bolder">
                   {item.status}
                  </div>
                </div>
              </div>





              <div className="row m-0">
                <div className="col px-8 py-6 mr-8">
                  <div className="font-size-sm text-muted font-weight-bold">
                    Start Date:
                  </div>
                  <div className="font-size-p font-weight-bolder mt-3">
                    {item.start_date}
                  </div>
                </div>
                <div className="col px-8 py-6">
                  <div className="font-size-sm text-muted font-weight-bold">
                    End Date:
                  </div>
                  <div className="font-size-p font-weight-bolder mt-3">
                    {item.end_date}
                  </div>
                </div>
              </div>




              <div className="row m-0">
                <div className="col px-8 py-6 mr-8">
                  <div className="font-size-sm text-muted font-weight-bold">Note:</div>
                  <div className="font-size-p font-weight-bolder mt-3">
                    {item.note}

                  </div>
                </div>
              </div>
            </div>
          </div>


        </div>
        </div>

        )):<h3 className='text-center mt-7'>No Data Found</h3>
       }
       </div>
          <div className="col-lg-4 col-xxl-4 ">
            <div className="row userCardquri">
              <div style={{position:"absolute",top:"-63px"}} className="col ">
                <div

                  className="d-flex rounded-top"
                  style={{ height: "65px", minHeight: "65px", background: "#1e1e2d" }}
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
                        {location?.state?.state?.Obj.username}
                      </div>
                    </div>
                    <div className="col px-8 py-3 rolequie">
                      <div className="font-size-sm text-muted font-weight-bold">
                        Email
                      </div>
                      <div className="font-size-h5 font-weight-bolder">
                        {location?.state?.state?.Obj.email}
                      </div>
                    </div>
                    <div className="col px-8 py-2 rolequie">
                      <div className="font-size-sm text-muted font-weight-bold">
                        Contact
                      </div>
                      <div className="font-size-h5 font-weight-bolder">
                        {location?.state?.state?.Obj.contact}

                      </div>
                    </div>
                    <div className="col px-8 py-2 rolequie">
                      <div className="font-size-sm text-muted font-weight-bold">
                        Joined At
                      </div>
                      <div className="font-size-h5 font-weight-bolder">
                        {location?.state?.state?.Obj.employment_start_date}

                      </div>
                    </div>
                    <div className="col px-8 py-2 rolequie">
                      <div className="font-size-sm text-muted font-weight-bold">
                      Address
                      </div>
                      <div className="font-size-h5 font-weight-bolder">
                        {location?.state?.state?.Obj.address}

                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* <div className=' status-card'>
              <div className='headingstatus'>
                <h4>Actions</h4>
              </div>
              <div className='updatestatusmain'>
                <select
                  onChange={(e) => setStatus(e.target.value)}
                  style={{ height: 38 }}
                  className=""
                  value={status}
                  aria-label="Default select example"
                >
                  {
                    getstatus.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.name}
                      </option>
                    ))

                  }

                </select>
                <button disabled={buttonLoading} onClick={handleChange} className='updateStatusButton'>Update</button>
              </div>
            </div> */}

          </div>


      </div>
    </>
  )
}

export default ViewHolidays