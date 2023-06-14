import React, { useEffect, useRef } from 'react'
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
import GooglePlacesAutocomplete, { geocodeByPlaceId, getLatLng } from 'react-google-places-autocomplete';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import { Switch as MuiSwitch } from '@material-ui/core';
import moment from "moment";
import { useSelector } from 'react-redux';
import { PremissionChecker } from '../../../services/PremissionChecker';

const { TextArea } = Input;

const EditDrawer = ({
    object,
    hideDrawer,
    drawerVisible,
    reload,
    rotaId
}) => {


    console.log("this is object", object)

    const user = useSelector(state => state.user.user)
    const isInitialMount = useRef(true);

    const googleInputRef = useRef()
    const authtoken = localStorage.getItem("userToken");
    var currentDate1 = new Date();

    currentDate1.setHours(9);
    currentDate1.setMinutes(0);
    currentDate1.setSeconds(0);

    var currentDate2 = new Date();

    currentDate2.setHours(18);
    currentDate2.setMinutes(0);
    currentDate2.setSeconds(0);

    const [latitude, setLatitude] = useState(null)
    const [longitude, setLongitude] = useState(null)
    const [address, setAddress] = useState(object.address)
    const [address2, setAddress2] = useState({
        label: object.address,
        value: { description: object.address },
    })
    const [color, setColor] = useState(object.color)
    const [title, setTitle] = useState(object.title)
    const [viewTitle, setviewTitle] = useState(object.title)
    const [shiftDate, setShiftdate] = useState(object.date)
    const [tempshiftDate, setTempshiftDate] = useState('')
    const [startTime, setstartTime] = useState(object.start ? object.start : new Date(currentDate1))
    const [endTime, setendTime] = useState(object.end ? object.end : new Date(currentDate2))
    const [isfullDay, setIsFullday] = useState(object.full_day == "1" ? true : false)
    const [isGeoFence, setIsGeoFence] = useState(object.isGeoFense)
    const [draft, setDraft] = useState(object.draft == "1" ? true : false)

    const [addLoading, setAddLoading] = useState(false)

    const [selectedDate, setSelectedDate] = React.useState(object.date);



    useEffect(() => {
        // This code will only run once on the initial mount of the component
        if (isInitialMount.current) {
            setAddress({
                label: 'New York City, NY, USA',
                value: { description: 'New York City, NY, USA' },
            });
            isInitialMount.current = false;
        }
    }, []);


    useEffect(() => {
        setSelectedDate(object.date);
        setstartTime(object.start)
        setendTime(object.end)
        // setIsFullday(object.isFullDay)
        setTitle(object.title)
        setviewTitle(object.title)
        setIsGeoFence(object.isGeoFense)
        setAddress(object.address)
        setDraft(object.draft == "1" ? true : false)
        setIsFullday(object.full_day == "1" ? true : false)
        setColor(object.color)
    }, [object.date, object.start, object.end, object.title, object.isGeoFense, object.address, object.color]);
    // On changes events


    console.log("complete", object)

    // useEffect(async () => {
    //     const results = await geocodeByAddress(value.label);
    //     const latLng = await getLatLng(results[0]);
    //     setAddress2(value);
    // }, [])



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


        let formatedDate = moment(selectedDate).format("YYYY-MM-DD");
        let formatedDate2 = moment(tempshiftDate).format("YYYY-MM-DD");

        // let startTime2 = stime.replace(/0(?=:|$)/g, "00")
        // let endTime2 = etime.replace(/0(?=:|$)/g, "00")



        // let lastStartTime = startTime2.split(":").map((part, index) => index === 0 && part.length === 1 ? "0" + part : part).join(":");
        // let lastEndTime = endTime2.split(":").map((part, index) => index === 0 && part.length === 1 ? "0" + part : part).join(":");
        const data = {
            user_id: object.user_id,
            title: title ? title : object.title,
            date: tempshiftDate ? formatedDate2 : object.date,
            full_day: 0,
            start_time: !isfullDay && formetTime(startTime),
            end_time: !isfullDay && formetTime(endTime),
            geo_fence: isGeoFence ? 1 : 0,
            color: color,
            latitude: isGeoFence ? latitude : null,
            longitude: isGeoFence ? longitude : null,
            address: isGeoFence ? address : null,
            draft: draft ? 1 : 0
        }


        const data2 = {
            user_id: object.user_id,
            title: title ? title : object.title,
            date: tempshiftDate ? formatedDate2 : object.date,
            full_day: 1,
            color: color,
            geo_fence: isGeoFence ? 1 : 0,
            latitude: isGeoFence ? latitude : null,
            longitude: isGeoFence ? longitude : null,
            address: isGeoFence ? address : null,
            draft: draft ? 1 : 0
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
        setTempshiftDate(date)
    };


    console.log("shiftDate", shiftDate);


    const handleSelect = (result) => {
        console.log(result.value.place_id);
        geocodeByPlaceId(result.value.place_id)
            .then((results) => {
                const { lat, lng } = results[0].geometry.location;
                console.log(results)
                setAddress(results[0].formatted_address)
                setLatitude(lat())
                setLongitude(lng())
                console.log(`Latitude: ${lat()}, Longitude: ${lng()}`);
            })
            .catch((error) => {
                console.log("Error", error);
            });
    };

    return (
        <Drawer
            // title={currentDate}
            width={420}
            onClose={() =>{ 
                setIsFullday(object.full_day == "1" ? true : false)
                hideDrawer()}}
            open={drawerVisible}
            bodyStyle={{
                paddingBottom: 50,
            }}
            extra={
                <Space>
                    <h3 className='text-center'>{`Edit:${viewTitle?.length > 32
                        ? viewTitle?.substr(0, 32) + "..."
                        : viewTitle}`}</h3>
                </Space>
            }>
            {
                addLoading ?
                    <div>
                        <Spin tip="Loading" size="large">
                            <div className="content" />
                        </Spin>
                    </div>

                    :

                    object?.completed == "1" ?
                        <div style={{ display: "flex", justifyContent: "center", flexDirection: "column", alignItems: "center", height: "380px" }}>
                            <h4 className='text-primary'>
                                Shif is completed you cannot edit it
                            </h4>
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
                                        <Switch
                                            checked={isfullDay}
                                            defaultChecked={object.isfullDay}
                                            className='ml-3'
                                            onChange={(checked) => setIsFullday(checked)}
                                        />

                                        {/* <input
                                            onChange={(e) => setIsFullday(e.target.checked)}
                                            checked={isfullDay}
                                            defaultChecked={object.isfullDay}
                                            type='checkbox' /> */}
                                    </div>
                                </div>
                                <div className='row d-flex justify-content-around m-3 mt-5'>

                                    {/* {
                                !isfullDay ? */}
                                    {/* <> */}

                                    <div className='d-flex align-items-center col-md-6'>
                                        <KeyboardTimePicker
                                            // disabled={isfullDay}
                                            margin="normal"
                                            id="start-time-picker"
                                            label="Start Time"
                                            value={startTime ? startTime : new Date(currentDate1)}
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
                                            value={endTime ? endTime : new Date(currentDate2)}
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
                                        <label>Title <span className='text-danger'>*</span></label>
                                        <textarea
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                            rows={4}
                                            className="form-control"
                                            placeholder="Shift title" />
                                    </div>
                                </div>
                                <div className='row d-flex justify-content-around m-3 mt-5'>
                                    <div className='d-flex align-items-center col-md-4'>
                                        <span>Geo Fence</span>
                                        {/* <AntdSwitch checked={isfullDay} className='ml-3' onChange={(checked) => setIsFullday(checked)} /> */}
                                        {/* <FormControlLabel
                                    value={'start'}
                                    control={<MuiSwitch
                                        value={isGeoFence}
                                        onChange={check => {
                                            setIsGeoFence(check.target.checked)
                                        }}
                                        color="primary" />}
                                    label="Geo Fence"
                                    labelPlacement="start"
                                /> */}
                                        <Switch checked={isGeoFence} className='ml-3' onChange={(checked) => setIsGeoFence(checked)} />


                                    </div>

                                    <div className='d-flex align-items-center col-md-4'>
                                        {/* <span>All day</span> */}
                                        {/* <AntdSwitch checked={isfullDay} className='ml-3' onChange={(checked) => setIsFullday(checked)} /> */}
                                        <span>Shift Color</span>
                                        <input value={color} onChange={(e) => setColor(e.target.value)} type={'color'} />
                                    </div>
                                    <div className='d-flex align-items-center col-md-4'>
                                        <span>Draft</span>
                                        {/* <AntdSwitch checked={isfullDay} className='ml-3' onChange={(checked) => setIsFullday(checked)} /> */}
                                        {/* <FormControlLabel
                                    value={'start'}
                                    control={<MuiSwitch
                                        value={isGeoFence}
                                        onChange={check => {
                                            setIsGeoFence(check.target.checked)
                                        }}
                                        color="primary" />}
                                    label="Geo Fence"
                                    labelPlacement="start"
                                /> */}
                                        <Switch checked={draft} className='ml-3' onChange={(checked) => setDraft(checked)} />


                                    </div>
                                </div>
                                {
                                    isGeoFence &&
                                    <div className='row d-flex justify-content-around m-3 mt-5'>
                                        <div className='d-flex align-items-center col-md-12'>
                                            <GooglePlacesAutocomplete
                                                apiKey="AIzaSyAwElRh57Tzj0OJJDr1VzLGXF1Xm6pcnUg"
                                                ref={googleInputRef}
                                                selectProps={{
                                                    renderSuggestions: () => {
                                                        return (
                                                            <div>
                                                                <label>Current location</label>
                                                            </div>
                                                        )
                                                    },
                                                    // value:address,
                                                    address,
                                                    onChange: handleSelect,
                                                    styles: {
                                                        input: (provided) => ({
                                                            ...provided,
                                                            color: 'blue',
                                                            width: 300

                                                        }),
                                                        option: (provided) => ({
                                                            ...provided,
                                                            color: 'blue',
                                                        }),
                                                        singleValue: (provided) => ({
                                                            ...provided,
                                                            color: 'blue',
                                                        }),
                                                    },
                                                }}
                                            />
                                        </div>
                                    </div>
                                }
                                <div className='row d-flex justify-content-around m-3 mt-5'>
                                    {
                                        PremissionChecker(user,'rota_shift.update')?
                                        <Button
                                        onClick={() => saveEvent()}
                                        type="primary" success>
                                        Update
                                    </Button>
                                      :
                                      null
                                    }
                                   {
                                        PremissionChecker(user,'rota_shift.delete')?
                                    <Button
                                        onClick={() => removeEvent()}
                                        type="primary" danger>
                                        Delete
                                    </Button>
                                       :
                                       null
                                     }

                                    <Button
                                        onClick={() => {
                setIsFullday(object.full_day == "1" ? true : false)                                         
                                            hideDrawer()}}
                                        type="primary" ghost >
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