import React, { useEffect } from 'react'
import { TimePicker, Switch, Col, DatePicker, Drawer, Form, Input, Spin, Select, Space, Button } from 'antd';
import dayjs from 'dayjs';
import { useState } from 'react';
import { baseUrl } from '../../../services/config';
import { toast } from 'react-hot-toast';
import DateFnsUtils from '@date-io/date-fns';
import {
    MuiPickersUtilsProvider,
    KeyboardTimePicker,
    KeyboardDatePicker,
} from '@material-ui/pickers';


const { TextArea } = Input;

const EditDrawer = ({
    object,
    hideDrawer,
    drawerVisible,
    reload,
    rotaId
}) => {

    const authtoken = localStorage.getItem("userToken");


    console.log("this is ", object)

    const [title, setTitle] = useState(object.title)
    const [shiftDate, setShiftdate] = useState(object.date)
    const [startTime, setstartTime] = useState(object.start)
    const [endTime, setendTime] = useState(object.end)
    const [isfullDay, setIsFullday] = useState(object.isFullDay)

    const [addLoading, setAddLoading] = useState(false)

    const [selectedDate, setSelectedDate] = React.useState(object.date);

    useEffect(() => {
        setSelectedDate(object.date);
        setstartTime(object.start)
        setendTime(object.end)
        setIsFullday(object.isFullDay)
        setTitle(object.title)
    }, [object.date, object.start, object.end, object.title, object.isFullDay]);
    // On changes events


    const onChangeDate = (date, dateString) => {
        console.log(date, dateString);
        setShiftdate(dateString)
    }

    const onChangeStartTime = (time) => {

        let stime = `${new Date(time).getHours()}:${new Date(time).getMinutes()}`
        console.log(time);
        setstartTime(time)
    };


    const onChangeEndTime = (time) => {
        let etime = `${new Date(time).getHours()}:${new Date(time).getMinutes()}`
        console.log(etime);
        setendTime(time)

    };



    const saveEvent = () => {

        setAddLoading(true)
        // let stime = `${new Date(startTime).getHours()}:${new Date(startTime).getMinutes()}:${new Date(startTime).getSeconds()}`

        // let etime = `${new Date(endTime).getHours()}:${new Date(endTime).getMinutes()}:${new Date(endTime).getSeconds()}`



        // let startTime2 = stime.replace(/0(?=:|$)/g, "00")
        // let endTime2 = etime.replace(/0(?=:|$)/g, "00")



        // let lastStartTime = startTime2.split(":").map((part, index) => index === 0 && part.length === 1 ? "0" + part : part).join(":");
        // let lastEndTime = endTime2.split(":").map((part, index) => index === 0 && part.length === 1 ? "0" + part : part).join(":");
        const data = {
            user_id: object.user_id,
            title: title ? title : object.title,
            date: selectedDate,
            full_day: 0,
            start_time: !isfullDay && formetTime(startTime),
            end_time: !isfullDay && formetTime(endTime),
        }
        const data2 = {
            user_id: object.user_id,
            title: title ? title : object.title,
            date: selectedDate,
            full_day: 1,
            // start_time: startTime ? formetTime(startTime) : object.start_time,
            // end_time: endTime ? formetTime(endTime) : object.end_time,
        }




        // let s = `${new Date(startTime).getHours()}:${new Date(startTime).getMinutes()}:${new Date(startTime).getSeconds()}`
        // let e = `${new Date(endTime).getHours()}:${new Date(endTime).getMinutes()}:${new Date(endTime).getSeconds()}`

        // const data2 = {
        //     user_id: selectedId,
        //     title: title,
        //     date: shiftDate,
        //     full_day: isfullDay ? 1 : 0,
        //     start_time: startTime,
        //     end_time: endTime
        // }
        console.log("form data", data);
        console.log("form data2", data2);

        let url = `${baseUrl}/mgmt/rota-shifts/${object.id}?_method=PUT`

        console.log(url);
        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${authtoken}`,
            },
            body: isfullDay ? JSON.stringify(data2) : JSON.stringify(data)
        }).then(res => res.json())
            .then((data) => {
                if (data.metadata.success) {
                    toast.success(data.metadata.message)
                    setAddLoading(false)
                    hideDrawer()
                    reload()
                } else if (!data.metadata.success) {
                    Object.values(data.metadata.message).map(msg => {
                        toast.error(msg)
                        setAddLoading(false)
                    })
                } else {
                    toast.error(`Something went wrong`)
                    setAddLoading(false)

                }
            }).catch(err => {
                console.log(err)
                setAddLoading(false)
            })

    }



    const formetTime = (date) => {

        let dd = new Date(date)
        
        const fd = new Intl.DateTimeFormat('en-us', {
            timeStyle: 'medium',
            hour12: false
        })
        return fd.format(dd)
    }



    console.log("isfullDay", isfullDay);

    const removeEvent = () => {
        fetch(`${baseUrl}/mgmt/rota-shifts/${object.id}`, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${authtoken}`,
            }
        }).then(res => res.json())
            .then((data) => {
                if (data.metadata.success) {
                    toast.success(data.metadata.message)
                    hideDrawer()
                    reload()
                } else if (!data.metadata.success) {
                    Object.values(data.metadata.message).map(msg => {
                        toast.error(msg)
                    })
                }
            })
    }





    const handleDateChange = (date) => {
        console.log(date);
        setShiftdate(date);
        setSelectedDate(date)
    };


    console.log("shiftDate", shiftDate);




    return (
        <Drawer
            // title={currentDate}
            width={420}
            onClose={() => hideDrawer()}
            open={drawerVisible}
            bodyStyle={{
                paddingBottom: 50,
            }}
            extra={
                <Space>
                    <h3 className='text-center'>{`Edit `}</h3>
                </Space>
            }
        >

            {

                addLoading ?
                    <div>
                        <Spin tip="Loading" size="large">
                            <div className="content" />
                        </Spin>
                    </div>

                    :
                    <>
                        <MuiPickersUtilsProvider utils={DateFnsUtils}>

                            <div className='row d-flex justify-content-around m-3'>
                                <div className='d-flex align-items-center col-md-6'>


                                    {/* <span>Date</span> */}
                                    <KeyboardDatePicker
                                        disableToolbar
                                        variant="inline"
                                        format="MM/dd/yyyy"
                                        margin="normal"
                                        id="date-picker-inline"
                                        label="Date"
                                        value={selectedDate}
                                        // defaultValue={new Date(object.date}
                                        // value={shiftDate ? shiftDate : new Date(object.start)}
                                        onChange={handleDateChange}
                                        KeyboardButtonProps={{
                                            'aria-label': 'change date',
                                        }}
                                    />
                                </div>
                                <div className='d-flex align-items-center col-md-6'>
                                    <span>All day</span>
                                    <Switch checked={isfullDay} className='ml-3' onChange={(checked) => setIsFullday(checked)} />

                                </div>
                            </div>
                            <div className='row d-flex justify-content-around m-3 mt-5'>

                                {/* {
                                    !isfullDay ? */}
                                        {/* <> */}

                                            <div className='d-flex align-items-center col-md-6'>
                                                <KeyboardTimePicker
                                                    disabled={isfullDay}
                                                    margin="normal"
                                                    id="start-time-picker"
                                                    label="Start Time"
                                                    value={startTime}
                                                    onChange={(date) => onChangeStartTime(date)}
                                                    KeyboardButtonProps={{
                                                        'aria-label': 'change time',
                                                    }}
                                                />
                                            </div>
                                            <div className='d-flex align-items-center col-md-6'>
                                                <KeyboardTimePicker
                                                    disabled={isfullDay}
                                                    margin="normal"
                                                    id="end-time-picker"
                                                    label="End Time"
                                                    value={endTime}
                                                    onChange={(date) => onChangeEndTime(date)}
                                                    KeyboardButtonProps={{
                                                        'aria-label': 'change time',
                                                    }}
                                                />
                                            </div>
                                        {/* </> */}
{/* 
                                        : null


                                } */}
                            </div>

                            <div className='row d-flex justify-content-around m-3 mt-5'>
                                <div className='col-md-12'>
                                    <label>Title</label>
                                    <textarea
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        rows={4}
                                        className="form-control"
                                        placeholder="Shift title" />
                                </div>
                            </div>
                            <div className='row d-flex justify-content-around m-3 mt-5'>
                                <Button
                                    onClick={() => saveEvent()}
                                    type="primary" success>
                                    Update
                                </Button>

                                <Button
                                    onClick={() => removeEvent()}
                                    type="ghost" success>
                                    Delete
                                </Button>

                                <Button
                                    onClick={() => hideDrawer()}
                                    type="link" danger>
                                    Cancel
                                </Button>
                            </div>
                        </MuiPickersUtilsProvider>
                    </>
            }


        </Drawer>
    )
}

export default EditDrawer