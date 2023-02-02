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
import { hahaleaves } from "./haha";
import { DatePicker as AntdDatePicker } from 'antd';


const AllHolidays = () => {


  const authtoken = localStorage.getItem("userToken");




  const [value, setValue] = useState();
  const [getDays, setGetDays] = useState([])
  const [tempList, settempList] = useState([])
  const [dataCounter, setDataCounter] = useState(false)

  const [holidaysList, setHolidaysList] = useState([])
  const [dateIndexList, setdateIndexList] = useState([])

  useEffect(() => {


    let d = new Date()
    var curr_moth = ("0" + (d.getMonth() + 1)).slice(-2)
    var curr_date = ("0" + (d.getDate())).slice(-2)
    let enddate = `${new Date(d).getFullYear()}-${curr_moth}-${curr_date}`

    getHolidaysCalendar(enddate)


  }, [])



  let laa = [
    {
      id: 12,
      date: '2023-01-01',
      isShown: true,
    },
    {
      id: 13,
      date: '2023-01-02',
      isShown: true,
    },
    {
      id: 14,
      date: '2023-01-03',
      isShown: true,
    },
    {
      id: 15,
      date: '2023-01-04',
      isShown: false,
    },
    {
      id: 16,
      date: '2023-01-05',
      isShown: false,
    },
    {
      id: 17,
      date: '2023-01-06',
      isShown: true,
    },
    {
      id: 18,
      date: '2023-01-07',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-09',
      isShown: false,
    },
    {
      id: 16,
      date: '2023-01-10',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-11',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-12',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-13',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-14',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-15',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-16',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-17',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-18',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-19',
      isShown: true,
    },
    {
      id: 163,
      date: '2023-01-20',
      isShown: true,
    },
    {
      id: 216,
      date: '2023-01-21',
      isShown: false,
    },
    {
      id: 162,
      date: '2023-01-22',
      isShown: true,
    },
    {
      id: 126,
      date: '2023-01-23',
      isShown: true,
    },
    {
      id: 1621,
      date: '2023-01-24',
      isShown: false,
    },
    {
      id: 16,
      date: '2023-01-25',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-26',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-27',
      isShown: false,
    },
    {
      id: 16,
      date: '2023-01-28',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-29',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-30',
      isShown: false,
    },
    {
      id: 16,
      date: '2023-01-31',
      isShown: true,
    },
    {
      id: 16,
      date: '2023-01-05',
      isShown: true,
    },
  ]

  const getHolidaysCalendar = (apidate) => {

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


    console.log(customDateArray)

    let myarr = []

    let dd = '2023-05-05'

    fetch(`${baseUrl}/mgmt/leave-calendar/${dd}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${authtoken}`,
      }
    }).then(res => res.json())
      .then((data) => {
        if (data.metadata.success) {
          // setHolidaysList(data.payload)
          let list = data.payload
          let newarr = []

          // first array manipulate
          // data.payload.forEach((element, index) => {
          //   element.leaves.map((leav, i) => {
          //     leav['isShown'] = false
          //     list[index].leaves[i] = leav
          //   })
          // });
          data.payload.map((element, index) => {
            element['header'] = customDateArray
            list[index] = element
            // element.leaves.map((leav, i) => {
            //   leav['isShown'] = false
            //   list[index].leaves[i] = leav
            // })
          });


          //2nd function 


          let secondList = list


          list.map((pehli, pehliIndex) => {
            pehli.leaves.map((leav, i) => {
              leav['subHeader'] = customDateArray
              leav['thisday'] = new Date(leav.day).getDate()
              secondList[pehliIndex].leaves[i] = leav
            })

          })

          /// 2nd calculation :p 
          // list.forEach((payloaddata, listIndex) => {
          //   payloaddata.leaves.map((liston, listonIndex) => {
          //     customDateArray.forEach((dayone, index) => {
          //       let d1 = `${new Date(dayone.fulldate).getFullYear()}-${new Date(dayone.fulldate).getMonth() + 1}-${new Date(dayone.fulldate).getDate()}`
          //       let d2 = `${new Date(liston.day).getFullYear()}-${new Date(liston.day).getMonth() + 1}-${new Date(liston.day).getDate()}`
          //       if (d1 == d2) {
          //         list[listIndex].leaves[listonIndex].isShown = true

          //       }
          //     })
          //   })
          // })

          setHolidaysList(secondList)

          console.log("my list", secondList)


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
        fulldate: moment(date).format("DD-MM-YYYY"),
        leave: true
      });
      date.setDate(date.getDate() + 1);
      customDateArray2.push(moment(date).format("YYYY-MM-DD"))
    }


    console.log("arrayyyy ===>", customDateArray);
    setGetDays(customDateArray)
    setdateIndexList(customDateArray2)

    let dataList = [...payload]

    let arrayList = []
    let usersList = []

    // payload.map((item, index) => {
    //   if (item.leave_applications.length > 0) {
    //     arrayList.push({
    //       name: item.username,
    //       leave: getLeaves(item.leave_applications)
    //     })
    //     // usersList.push({
    //     //   userName: item.first_name + " " + item?.last_name
    //     // })

    //     // item.leave_applications.forEach((data, dataIndex) => {
    //     //   arrayList.push({
    //     //     usersList: usersList,
    //     //     start_date: item.leave_applications[item.leave_applications.length - 1].start_date,
    //     //     end_date: item.leave_applications[item.leave_applications.length - 1].end_date
    //     //   })

    //     // })

    //   }

    // })
    // settempList(arrayList)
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


  let payload = [
    {
      name: 'sami',
      leaves: ['20-02-2023', '21-02-2023', '22-02-2023', '23-02-2023', '24-02-2023']
    },
    {
      name: 'test user',
      leaves: ['10-02-2023', '11-02-2023', '12-02-2023', '13-02-2023', '14-02-2023']

    },
    {
      name: 'ahmad',
      leaves: ['01-02-2023', '02-02-2023', '03-02-2023', '04-02-2023', '05-02-2023']

    },
    {
      name: 'khali penywa',
      leaves: []

    }
  ]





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

          <div className="col-lg-2">
            <small className="form-text text-muted">
              <b>Filter</b> by holiday Type
            </small>
            <select
              className="form-control"
              placeholder="Filter by Role"
              name="type"
            // onChange={(e) => {
            //   setstatus_name(e.target.value);
            // }}
            // value={status_name}
            >
              <option value="">All</option>
              {
                ['Annual Leaves', 'Sickness', 'WFH'].map(statu => (
                  <option key={statu} value={statu}>{statu}</option>
                ))
              }
            </select>

          </div>


          <div className="col-md-2">
            <small className="form-text text-muted">
              <b>Filter</b> by date
            </small>
            <AntdDatePicker style={{ height: 38 }} onChange={onChangeDate} />
          </div>



          <div className="col-md-5 d-flex justify-content-end">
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
                  <span className="">{dayo.day}</span>
                  <span className="tableDays text-black">{dayo.date}</span>
                </div>
              ))
            }

          </div>


        </div>


        {
          payload.map((user, i) => {
            return (
              <div className="row">
                {/* <div className="" style={{ display: 'flex', alignItems: 'center' }}> */}
                <div className="col-md-2 d-flex align-items-center">
                  <h3>{user.name}</h3>
                </div>
                <div className="col-md-10 d-flex">
                  {
                    getDays.map((date, dateIndex) => {

                      if (user.leaves.includes(date.fulldate)) {
                        return (
                          <OverlayTrigger
                            key={date.id}
                            placement={'top'}
                            overlay={
                              <Tooltip id={`tooltip-${date.fulldate}`}>
                                <strong>{date.fulldate}</strong>.
                              </Tooltip>
                            }
                          >
                            <div className="box">
                              <GiPalmTree size={20} color="green" />
                            </div>
                          </OverlayTrigger>
                        )
                      }

                      else {
                        return (

                          <div className="box">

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








      </Paper>
    </>
  );
};

export default AllHolidays;
