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
import { Tooltip } from '@material-ui/core';

const AllHolidays = () => {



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
  const [tempList, settempList] = useState([
    // {
    //   userName:"sami",
    //   date:10,

    // }
  ])


  // structure that we have to do.

  // [
  //   {
  //     date: 10,
  //     day: "mon",
  //     leave: true,
  //     userName: "sami",

  //   }


  // {
  //     date: 11,
  //     day: "tues",
  //     leave: true,
  //     userName: "sami",

  //   }



  // ]


  // structure that we have in api.

  // [
  //   {
  //     "username": "system admin",
  //     "first_name": "System",
  //     "last_name": "Admin",
  //     "email": "admin@system.com",
  //     leave_applications: [
  //       {
  //         "start_date": "2023-05-16",
  //         "end_date": "2023-05-17",
  //         "note": "This is a note",
  //         "leaves": [
  //           {
  //             "id": 3,
  //             "day": "2023-05-16",
  //             "duration": "FIRST_HALF"
  //           },
  //           {
  //             "id": 4,
  //             "day": "2023-05-17",
  //             "duration": "SECOND_HALF"
  //           }
  //         ]
  //       },

  //     ]
  //   }
  // ]


  useEffect(() => {
    let year = new Date().getFullYear();
    let month = new Date().getMonth();

    const date = new Date(year, month, 1);

    const customDateArray = [];



    while (date.getMonth() === month) {
      customDateArray.push({
        date: new Date(date).getDate(),
        day: moment(date).format("dd"),
        leave: 0,
        userName: "sami",
        leaveType: "sickleave",
        userName: 'smai',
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



  const users = [
    {
      name: "fahad"
    },
    {
      name: "Admin"
    },
    {
      name: "Ahmad"
    }
  ]



  const getColor = item => {
    let bgColor = ''
    if (item.leaveType == "Sickness") {
      bgColor = 'red'
    } else if (item.leaveType == 'Annual leave') {
      bgColor = 'green'
    }

    return bgColor

  }





  console.log("getDays==>", tempList)
  return (
    <>
      <Paper
        style={{ marginTop: "10px", marginBottom: "10px", padding: "15px" }}
      >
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

              const dates = [];

              while (date.getMonth() === month) {
                dates.push({
                  date: new Date(date).getDate(),
                  day: moment(date).format("dd"),
                  leave: 0,
                  userName: "sami",
                  leaveType: "annual",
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
        <div className="row">

          <div className="col-md-2">
            <div className="mt-8 mx-5">
              <h4>Users</h4>
              <div className="mt-7">
                {
                  tempList.map((user) => (
                    <p className="userNameStyling">{user.name}</p>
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
                  tempList.map(use => (
                    <tr>
                      {
                        use.leave?.map((item) => (
                          <Tooltip title={item.leaveType} arrow>
                            <td key={item.id} style={{ border: "1px solid lightGray", backgroundColor: getColor(item), height: "40px" }}>
                              <span className="tableDays text-white">{item.leaveType}</span>
                            </td>
                          </Tooltip>
                        ))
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
