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

const AllHolidays = () => {
  const [value, setValue] = useState();
  const [getDays,setGetDays]=useState([])

  useEffect(() => {
    let year = new Date().getFullYear();
              let month = new Date().getMonth();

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
  }, [])
  const users=[
    {
      name:"fahad"
    },
    {
      name:"Admin"
    }
  ]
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
              users.map((use)=>(
                     <p className="userNameStyling">{use.name}</p>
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
                   getDays?.map((item)=>(
                    <th style={{border:"1px solid lightGray"}}>{item.date}
                    <span className="tableDays">{item.day}</span>
                    </th>        
                    ))
                  }
                  </tr>
                  </thead>
                  <tbody>
                   {
                    users.map((use)=>(
                      <tr>
                      {
                   getDays?.map((item)=>(
                    <td style={{border:"1px solid lightGray",height:"40px"}}>
                    </td>        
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
