import { Paper, TextField } from "@material-ui/core";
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



const AllHolidays = () => {


  const authtoken = localStorage.getItem("userToken");


  let testingArrayList = [
    {
      name: "kamran",
      leave: [
        {
          date: 10,
          day: "monday",
          leave: true,
          type: {
            name: "",
            icon: ""
          },
          duration: null,
        }, {
          date: 10,
          day: "monday",
          leave: false,
          duration: null,
        }
      ]
    },
    {
      name: "Haseeb",
      leave: [
        {
          date: 10,
          day: "tue",
          leave: true,
          duration: null,
        }, {
          date: 10,
          day: "wed",
          leave: false,
          duration: null,
        }
      ]
    }
  ]





  const [value, setValue] = useState();
  const [getDays, setGetDays] = useState([])
  const [tempList, settempList] = useState([])

  const [holidaysList, setHolidaysList] = useState([])

  // structure that we have to do.



  useEffect(() => {


    let d = new Date()
    var curr_moth = ("0" + (d.getMonth() + 1)).slice(-2)
    var curr_date = ("0" + (d.getDate())).slice(-2)
    let enddate = `${new Date(d).getFullYear()}-${curr_moth}-${curr_date}`

    getHolidaysCalendar(enddate)


  }, [])



  const getHolidaysCalendar = (date) => {

    fetch(`${baseUrl}/mgmt/leave-calendar/${date}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${authtoken}`,
      }
    }).then(res => res.json())
      .then((data) => {
        if (data.metadata.success) {
          // setHolidaysList(data.payload)
          let list = data.payload
          data.payload.forEach((element, index) => {
            element.leaves.map((leav, i) => {
              leav['holi'] = new Date(leav.day).getDate()
              list[index].leaves[i] = leav
            })
          });

          setHolidaysList(list)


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


  useEffect(() => {
    let year = new Date().getFullYear();
    let month = new Date().getMonth();

    const date = new Date(year, month, 1);

    let d = new Date()
    var curr_moth = ("0" + (d.getMonth() + 1)).slice(-2)
    var curr_date = ("0" + (d.getDate())).slice(-2)
    let enddate = `${new Date(d).getFullYear()}-${curr_moth}-${curr_date}`

    const customDateArray = [];


    while (date.getMonth() === month) {
      customDateArray.push({
        date: new Date(date).getDate(),
        day: moment(date).format("dd"),
        leave: 0,
        fulldate: enddate.toString(),
        leave: true
      });
      date.setDate(date.getDate() + 1);
    }

    console.log("arrayyyy ===>", customDateArray);
    setGetDays(customDateArray)

    let dataList = [...payload]

    let arrayList = []
    let usersList = []

    payload.map((item, index) => {
      if (item.leave_applications.length > 0) {
        arrayList.push({
          name: item.username,
          leave: getLeaves(item.leave_applications)
        })
        // usersList.push({
        //   userName: item.first_name + " " + item?.last_name
        // })

        // item.leave_applications.forEach((data, dataIndex) => {
        //   arrayList.push({
        //     usersList: usersList,
        //     start_date: item.leave_applications[item.leave_applications.length - 1].start_date,
        //     end_date: item.leave_applications[item.leave_applications.length - 1].end_date
        //   })

        // })

      }

    })

    settempList(arrayList)
    console.log("arrayList", arrayList)
    // settempList(arrayList)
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

    return duration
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




  const getIcon = type => {

    let icon;

    if (type == 'Annual leave') {
      icon = (<GiPalmTree />)
    }
    else if (type == 'FULL_DAY') {
      icon = <BsFillCircleFill />
    }
    else if (type == 'FIRST_HALF') {
      icon = <BsCircleHalf />
    }
    else if (type == 'SECOND_HALF') {
      icon = <BsCircleHalf />
    }
    else if (type == 'FULL_DAY') {
      icon = <BsFillCircleFill />
    }


    return icon
  }



  console.log("getDays==>", tempList)

  function userExists(username, arr) {
    return arr.some(function (el) {
      return el.fulldate == username;
    });
  }




  return (
    <>
      <Paper
        style={{ marginTop: "10px", marginBottom: "10px", padding: "15px" }}
      >
        <div className="row">
          <div className="col-md-6">
            <MuiPickersUtilsProvider utils={DateFnsUtils}>
              <DatePicker
                views={["year", "month"]}
                label="Year and Month"
                minDate={new Date("2012-03-01")}
                maxDate={new Date()}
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
                      fulldate: ddd.toString(),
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
          <div className="col-md-6 d-flex justify-content-end">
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
          </div>

        </div>
        <div className="row">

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
                    getDays?.map((item) => (
                      <th key={item.id} style={{ border: "1px solid lightGray" }}>
                        {item.date}
                        <span className="tableDays">{item.day}</span>

                      </th>
                    ))
                  }
                </tr>
              </thead>
              <tbody>
                {
                  holidaysList.map(use => (
                    <tr>
                      {
                        // getDays.map((day) => (
                        use.leaves?.map((item) => (
                          userExists(item.day,use.leaves) ?
                            <OverlayTrigger
                              key={item.id}
                              placement={'top'}
                              overlay={
                                <Tooltip id={`tooltip-${item.type.name}`}>
                                  <strong>{item.type.name}</strong>.
                                </Tooltip>
                              }
                            >
                              <td className="text-center" key={item.id} style={{ border: "1px solid lightGray", height: "40px" }}>
                                {/* <span className="tableDays text-black">{item.type?.name}</span> */}

                                {
                                  item.type.name == 'Annual leave' ?
                                    <GiPalmTree color="green" /> : null
                                }
                              </td>
                            </OverlayTrigger>

                            : <td className="text-center" key={item.id} style={{ border: "1px solid lightGray", height: "40px" }}>

                            </td>

                        ))
                        // ))
                      }
                    </tr>
                  ))
                }
              </tbody>
            </Table>
          </div>
        </div>
      </Paper>
    </>
  );
};

export default AllHolidays;
