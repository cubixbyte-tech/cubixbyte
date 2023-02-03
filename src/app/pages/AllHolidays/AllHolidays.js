import { Box, Paper, TextField } from "@material-ui/core";
import React, { useEffect, useState } from "react";
import moment from "moment";
import './allholidays.css'
import DateFnsUtils from "@date-io/date-fns";
import {
  MuiPickersUtilsProvider,
  KeyboardTimePicker,
  DatePicker,
} from "@material-ui/pickers";
import { Table } from "react-bootstrap";
import { payload } from './data.json'
// import { Tooltip } from '@material-ui/core';
import { baseUrl } from "../../../services/config";
import { toast } from "react-hot-toast";
import { GiPalmTree } from 'react-icons/gi'
import { BsFillCircleFill, BsCircleHalf } from 'react-icons/bs'
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';
import { Avatar } from '@material-ui/core';
import { hahaleaves } from "./haha";
import DoneIcon from '@material-ui/icons/Done';
import { DatePicker as AntdDatePicker } from 'antd';
import Drawer from '@material-ui/core/Drawer';
import { QuickPanel } from "../../../_metronic/layout/components/extras/offcanvas/QuickPanel";
import { Tab, Nav } from "react-bootstrap";
import SVG from "react-inlinesvg";
import { toAbsoluteUrl } from "../../../_metronic/_helpers";


const AllHolidays = () => {


  const authtoken = localStorage.getItem("userToken");

  const [selectedTab, setSelectedTab] = useState("AuditLogs");

  const setTab = _tabName => {
    setSelectedTab(_tabName);
  };


  const [value, setValue] = useState();
  const [getDays, setGetDays] = useState([])
  const [tempList, settempList] = useState([])
  const [dataCounter, setDataCounter] = useState(false)

  const [holidaysList, setHolidaysList] = useState([])
  const [dateIndexList, setdateIndexList] = useState([])

  const [leaveDetails, setleaveDetails] = useState({})



  const [drawerModal, setdrawerModal] = useState(false)









  useEffect(() => {


    let d = new Date()
    var curr_moth = ("0" + (d.getMonth() + 1)).slice(-2)
    var curr_date = ("0" + (d.getDate())).slice(-2)
    let enddate = `${new Date(d).getFullYear()}-${curr_moth}-${curr_date}`

    getHolidaysCalendar(enddate)


  }, [])




  const getHolidaysCalendar = (apidate) => {

    let year = new Date(apidate).getFullYear();
    let month = new Date(apidate).getMonth();

    const date = new Date(year, month, 1);

    let d = new Date()
    var curr_moth = ("0" + (d.getMonth() + 1)).slice(-2)
    var curr_date = ("0" + (d.getDate())).slice(-2)
    let enddate = `${new Date(d).getFullYear()}-${curr_moth}-${curr_date}`

    const customDateArray = [];
    const customDateArray2 = [];


    console.log('ye date arhi h bhai month', date)


    while (date.getMonth() === month) {
      customDateArray.push({
        date: new Date(date).getDate(),
        day: moment(date).format("dd"),
        leave: 0,
        fulldate: moment(date).format("YYYY-MM-DD"),
        leave: true
      });
      date.setDate(date.getDate() + 1);
      customDateArray2.push(moment(date).format("YYYY-MM-DD"))
    }


    setGetDays(customDateArray)


    console.log(customDateArray)

    let myarr = []

    let dd = '2023-05-05'

    fetch(`${baseUrl}/mgmt/leave-calendar/${apidate}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${authtoken}`,
      }
    }).then(res => res.json())
      .then((data) => {
        if (data.metadata.success) {

          //@do not remove please 

          // let newData = data.payload
          // data.payload.map((userone, userIndex) => {
          //   userone['thisLeaves'] = userone?.leaves?.reduce(function (map, obj, i) {
          //     map[i] = obj.day;
          //     return Object.values(map);
          //   }, {});
          //   newData[userIndex] = userone
          // })

          // data.payload.map((user) => {
          //   customDateArray.map((date, i) => {
          //     console.log(date.fulldate)
          //     if(user.leaves_days.includes(date.fulldate)){
          //       console.log('yes')
          //     }else{
          //       console.log('no')
          //     }
          //   })

          // })

          setHolidaysList(data.payload)

          // console.log("my list", newData)


        } else if (!data.metadata.success) {
          Object.values(data.metadata.message).map(msg => {
            toast.error(msg)
          })
        } else {
          toast.error('Something went wrong! 😔')
        }
      }).catch(err => {
        console.log(err)
      })
  }


  // const getStatus


  useEffect(() => {
    let year = new Date().getFullYear();
    let month = new Date().getMonth();

    const date = new Date(year, month, 1);

    let d = new Date()
    var curr_moth = ("0" + (d.getMonth() + 1)).slice(-2)
    var curr_date = ("0" + (d.getDate())).slice(-2)
    let enddate = `${new Date(d).getFullYear()}-${curr_moth}-${curr_date}`

    const customDateArray = [];
    const customDateArray2 = [];


    while (date.getMonth() === month) {
      customDateArray.push({
        date: new Date(date).getDate(),
        day: moment(date).format("dd"),
        leave: 0,
        fulldate: moment(date).format("YYYY-MM-DD"),
        leave: true
      });
      date.setDate(date.getDate() + 1);
      customDateArray2.push(moment(date).format("YYYY-MM-DD"))
    }


    console.log("arrayyyy ===>", customDateArray);
    setGetDays(customDateArray)
    setdateIndexList(customDateArray2)
  }, [])



  //get particular leaves according to user

  const getLeaves = (arr) => {
    let list = []

    arr.map(item => {
      list.push({
        status: item.status,
        start_date: item.start_date,
        end_date: item.end_date,
        date: getDatefrom(item.start_date),
        leaveType: item?.type?.name,
        duration: getDuration(item.start_date, item.end_date)
      })
    })
    return list
  }

  //get durations from dates 
  const getDuration = (d1, d2) => {

    let duration = ''
    const date1 = new Date(d1);
    const date2 = new Date(d2);
    const diffTime = Math.abs(date2 - date1);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    duration = diffDays
    let nrr = duration == 1 ? `${duration + 1} Day` : `${duration + 1} Days`
    return nrr
  }

  // get date from object when user request leave


  const getDatefrom = (date) => {

    let fdate = ''
    let d = new Date('2023-05-16')
    fdate = d.getDate()
    return fdate

  }

  const getColor = item => {
    let bgColor = ''
    if (item.type.name == "Sickness") {
      bgColor = 'red'
    } else if (item.type.name == 'Annual leave') {
      bgColor = 'purple'
    }

    return bgColor

  }







  const onChangeDate = (date, dateString) => {
    console.log(date, dateString);
  };



  function checkandBalance(arr, name) {

    const { length } = arr;
    const id = length + 1;
    const found = arr.some(el => el.day === name);

    // if (!found) arr.push({ id, day: name });
    return found;
  }


  // let newData = payload

  // payload.map((userone, userIndex) => {
  //   userone['thisLeaves'] = userone?.leaves?.reduce(function (map, obj, i) {
  //                                 map[i] = obj.day;
  //                                 return Object.values(map);
  //                               }, {});
  //   newData[userIndex] = userone
  // })



  const getFunc = (arr) => {
    var res = arr.reduce(function (map, obj, i) {
      map[i] = obj.day;
      return map;
    }, {});
    return Object.values(res)
  }


  console.log("get days?", getDays)

  // getFunc(payload[0].leaves)




  const getLeaveDetails = (userId, date) => {

    console.log(userId)
    console.log(date)

    fetch(`${baseUrl}/mgmt/users/${userId}/leave-date/${date}/application`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${authtoken}`,
      }
    }).then(res => res.json())
      .then((data) => {

        if (data.metadata.success) {
          setleaveDetails(data.payload)
          setdrawerModal(true)
        }

      }).catch(err => {
        console.log(err)
      })
  }








  // const getDuration = (d1, d2) => {

  //   let duration = ''
  //   const date1 = new Date(d1);
  //   const date2 = new Date(d2);
  //   const diffTime = Math.abs(date2 - date1);
  //   const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  //   duration = diffDays

  //   return duration
  // }





  return (
    <>
      <Paper
        style={{ marginTop: "10px", marginBottom: "10px", padding: "15px" }}
      >
        <div className="row">
          <div className="col-md-3">
            <MuiPickersUtilsProvider utils={DateFnsUtils}>
              <DatePicker
                views={["year", "month"]}
                label="Year and Month"
                // minDate={new Date("2012-03-01")}
                // maxDate={new Date()}

                value={value}
                onChange={(dateee) => {
                  setValue(dateee);
                  console.log("date===>", dateee);
                  let year = new Date(dateee).getFullYear();
                  let month = new Date(dateee).getMonth();

                  const date = new Date(year, month, 1);
                  // get Data from api

                  let d = new Date(dateee)
                  var curr_moth = ("0" + (d.getMonth() + 1)).slice(-2)
                  var curr_date = ("0" + (d.getDate())).slice(-2)
                  let ddd = `${new Date(d).getFullYear()}-${curr_moth}-${curr_date}`
                  getHolidaysCalendar(ddd)

                  const dates = [];

                  while (date.getMonth() === month) {
                    dates.push({
                      date: new Date(date).getDate(),
                      day: moment(date).format("dd"),
                      leave: 0,
                      fulldate: moment(date).format("YYYY-MM-DD"),
                    });
                    date.setDate(date.getDate() + 1);
                  }

                  console.log("arrayyyy ===>", dates);
                  setGetDays(dates)
                }}
                renderInput={(params) => (
                  <TextField {...params} helperText={null} />
                )}
              />
            </MuiPickersUtilsProvider>
          </div>

          {/* <div className="col-lg-2">
            <small className="form-text text-muted">
              <b>Filter</b> by holiday Type
            </small>
            <select
              className="form-control"
              placeholder="Filter by Role"
              name="type"
        
            >
              <option value="">All</option>
              {
                ['Annual Leaves', 'Sickness', 'WFH'].map(statu => (
                  <option key={statu} value={statu}>{statu}</option>
                ))
              }
            </select>

          </div> */}


          <div className="col-md-2">
            <small className="form-text text-muted">
              <b>Filter</b> by date
            </small>
            <AntdDatePicker style={{ height: 38 }} onChange={onChangeDate} />
          </div>



          {/* <div className="col-md-5 d-flex justify-content-end">
            <div className="m-3">
              <b>Annual leave:</b>
              <GiPalmTree className="ml-2" size={25} color="green" />
            </div>
            <div className="m-3">
              <b>Sickness:</b>
              <BsFillCircleFill className="ml-2" size={25} color="#FF6771" />
            </div>
            <div className="m-3">
              <b>Half Day:</b>
              <BsCircleHalf className="ml-2" size={25} color="#FF6771" />
            </div>
          </div> */}

        </div>
        {/* <div className="row">

          <div className="col-md-2">
            <div className="mt-8 mx-5">
              <h4>Users</h4>
              <div className="mt-7">
                {
                  holidaysList.map((user) => (
                    <div className="userNameStyling"><Avatar sizes={20} alt={user.first_name} /><p>{`${user.first_name} ${user.last_name}`}</p></div>
                  ))
                }
              </div>
            </div>
          </div>

          <div className="col-md-10">
            <Table responsive className="mt-5">
              <thead>
                <tr id="tbl">
                  {
                    holidaysList?.map((item) => (
                      <th key={item.id} style={{ border: "1px solid lightGray" }}>
                        {
                          item.header.map(head => (
                            <span className="tableDays">{head.date}</span>
                          ))
                        }

                      </th>
                    ))
                  }
                </tr>
              </thead>
              <tbody>
                {
                  holidaysList.map((use) => {
                    let dataArray = []
                    return (
                      <tr>
                        {
                          use.leaves?.map((item, dataIndex) => {
                            return (
                              <OverlayTrigger
                                key={item.id}
                                placement={'top'}
                                overlay={
                                  <Tooltip id={`tooltip-${item.date}`}>
                                    <strong>{item.date}</strong>.
                                  </Tooltip>
                                }
                              >
                                <td className="text-center" key={item.id} style={{ border: "1px solid lightGray", height: "40px" }}>
                                  <GiPalmTree size={20} color="green" />
                                </td>
                              </OverlayTrigger>
                            )

                          })

                        }

                      </tr>
                    )
                  })
                }
              </tbody>
            </Table>
          </div>
        </div> */}


        {/* <p>Next game</p> */}
        {/* <div className="row">
          <div className="con1 col-md-1 mt-2">
            <h5>Users</h5>
          </div>
          <div className="con2 col-md-11 d-flex">
            {
              getDays.map((head, headIndex) => (
                <div className="box">
                  <b>{head.date}</b>
                </div>
              ))
            }
          </div>


        </div> */}
        {/* <div className="d-flex">
       
        </div> */}
        {/* 
        <div className="row">

          <div className="con1 col-md-1 mt-2">
            {
              holidaysList.map((user, i) => (
                <h5 style={{ height: 50, width: 50 }}>{user.first_name.slice(0, 5)}</h5>
              ))
            }
          </div>
          <div className="con2 col-md-11">
          

          </div>


        </div> */}
        <div className="row mt-3">

          <div className="col-md-2" style={{ display: 'flex', alignItems: 'center' }}>
            <h3 style={{ color: '#C6C5C9' }}>Users</h3>
          </div>
          <div className="col-md-10 d-flex">
            {
              getDays.map((dayo, i) => (
                <div className="box">
                  <span >{dayo.day}</span>
                  <span >{dayo.date}</span>
                </div>
              ))
            }

          </div>


        </div>


        {
          holidaysList.map((user, i) => {
            return (
              <div className="row">
                {/* <div className="" style={{ display: 'flex', alignItems: 'center' }}> */}
                <div className="col-md-2 d-flex align-items-center">
                  <h6>{user.first_name}</h6>
                </div>
                <div className="col-md-10 d-flex">
                  {
                    getDays.map((date, dateIndex) => {
                      if (user.leaves_days.includes(date.fulldate)) {
                        return (
                          <OverlayTrigger
                            key={date.id}
                            placement={'top'}
                            overlay={
                              <Tooltip id={`tooltip-${date.fulldate}`}>
                                <strong>{date.fulldate}</strong>
                              </Tooltip>
                            }
                          >

                            <div
                              style={{ cursor: 'pointer' }}
                              onClick={() => getLeaveDetails(user.id, date.fulldate)} className="box2">

                              <DoneIcon size={20} color="green" />
                            </div>
                          </OverlayTrigger>
                        )
                      }

                      else {
                        return (

                          <div className="box2">

                          </div>

                        )
                      }

                    })
                  }
                </div>
                {/* </div> */}
              </div>
            )
          })
        }

        {/* NOw we will check if item is already exits in array then show box otherwise show date */}

        <Drawer
          anchor={'right'}
          open={drawerModal}
          onClose={() => setdrawerModal(false)}
        >

          <div style={{ minWidth: '400px' }}>

            <div className="row" style={{ justifyContent: 'flex-end', margin: 10 }}>

              <div onClick={() => setdrawerModal(false)} className="offcanvas-close mt-n1 pr-5">
                <a
                  href="#"
                  className="btn btn-xs btn-icon btn-light btn-hover-primary"
                  id="kt_quick_panel_close"
                >
                  <i className="ki ki-close icon-xs text-muted"></i>
                </a>
              </div>

            </div>


            <div className="mt-5 text-center">
              <span className="font-weight-bolder">Leave Detail</span>
            </div>



            <div className="row p-4">
              <div className="col-md-6">
                <label><strong>Name</strong></label>
              </div>
              <div className="col-md-6">
                <span>{leaveDetails?.type?.name}</span>
              </div>
            </div>
            <div className="row p-4">
              <div className="col-md-6">
                <label><strong>Paid</strong></label>
              </div>
              <div className="col-md-6">
                <span>{leaveDetails?.type?.paid ? 'Yes' : 'No'}</span>
              </div>
            </div>
            <div className="row p-4">
              <div className="col-md-6">
                <label><strong>Status</strong></label>
              </div>
              <div className="col-md-6">
                <span>{leaveDetails?.status}</span>
              </div>
            </div>

            <div className="row p-4">
              <div className="col-md-6">
                <div className="row">
                  <div className="col-md-5">
                    <label><strong>Start Date:</strong></label>
                  </div>
                  <div className="col-md-7">
                    <span>{leaveDetails?.start_date}</span>
                  </div>
                </div>

              </div>
              <div className="col-md-6">
                <div className="row">
                  <div className="col-md-5">
                    <label><strong>End Date:</strong></label>
                  </div>
                  <div className="col-md-7">
                    <span>{leaveDetails?.end_date}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="row p-4">
              <div className="col-md-6">
                <label><strong>Duration</strong></label>
              </div>
              <div className="col-md-6">
                {/* <span>{getDuration(leaveDetails.start_date, leaveDetails.end_date)}</span> */}
                <span>{Math.round(moment.duration(moment(leaveDetails?.end_date, "YYYY-MM-DD").diff(moment(leaveDetails?.start_date, "YYYY-MM-DD"))).asDays() + 1) || 1}</span>
              </div>
            </div>


          </div>
        </Drawer>



      </Paper>
    </>
  );
};

export default AllHolidays;
