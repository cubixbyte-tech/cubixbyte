import React, { useEffect, useRef } from 'react'
import { TimePicker, Switch, Col, DatePicker, Drawer, Form, Input, Spin, Space, Button, Select as AntSelect
} from 'antd';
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
import Select from 'react-select'
import DeleteRecureModal from '../DeleteRecureModal/DeleteRecureModal';
import DeleteShift from '../DeleteRecureModal/DeleteShift';
import UpdateRecureModal from '../UpdateRecureModal/UpdateRecureModal';

const { TextArea } = Input;
const { RangePicker } = DatePicker;
const EditDrawer = ({
    defColor,
    object,
    hideDrawer,
    drawerVisible,
    reload,
    rotaId,
    defUser,
    allUsers
}) => {
    const timeArray = [
        { label: '12:00 am', value: '00:00:00' },
        { label: '0:30 am', value: '00:30:00' },
        { label: '1:00 am', value: '01:00:00' },
        { label: '1:30 am', value: '01:30:00' },
        { label: '2:00 am', value: '02:00:00' },
        { label: '2:30 am', value: '02:30:00' },
        { label: '3:00 am', value: '03:00:00' },
        { label: '3:30 am', value: '03:30:00' },
        { label: '4:00 am', value: '04:00:00' },
        { label: '4:30 am', value: '04:30:00' },
        { label: '5:00 am', value: '05:00:00' },
        { label: '5:30 am', value: '05:30:00' },
        { label: '6:00 am', value: '06:00:00' },
        { label: '6:30 am', value: '06:30:00' },
        { label: '7:00 am', value: '07:00:00' },
        { label: '7:30 am', value: '07:30:00' },
        { label: '8:00 am', value: '08:00:00' },
        { label: '8:30 am', value: '08:30:00' },
        { label: '9:00 am', value: '09:00:00' },
        { label: '9:30 am', value: '09:30:00' },
        { label: '10:00 am', value: '10:00:00' },
        { label: '10:30 am', value: '10:30:00' },
        { label: '11:00 am', value: '11:00:00' },
        { label: '11:30 am', value: '11:30:00' },
        { label: '12:00 pm', value: '12:00:00' },
        { label: '12:30 pm', value: '12:30:00' },
        { label: '1:00 pm', value: '13:00:00' },
        { label: '1:30 pm', value: '13:30:00' },
        { label: '2:00 pm', value: '14:00:00' },
        { label: '2:30 pm', value: '14:30:00' },
        { label: '3:00 pm', value: '15:00:00' },
        { label: '3:30 pm', value: '15:30:00' },
        { label: '4:00 pm', value: '16:00:00' },
        { label: '4:30 pm', value: '16:30:00' },
        { label: '5:00 pm', value: '17:00:00' },
        { label: '5:30 pm', value: '17:30:00' },
        { label: '6:00 pm', value: '18:00:00' },
        { label: '6:30 pm', value: '18:30:00' },
        { label: '7:00 pm', value: '19:00:00' },
        { label: '7:30 pm', value: '19:30:00' },
        { label: '8:00 pm', value: '20:00:00' },
        { label: '8:30 pm', value: '20:30:00' },
        { label: '9:00 pm', value: '21:00:00' },
        { label: '9:30 pm', value: '21:30:00' },
        { label: '10:00 pm', value: '22:00:00' },
        { label: '10:30 pm', value: '22:30:00' },
        { label: '11:00 pm', value: '23:00:00' },
        { label: '11:30 pm', value: '23:30:00' },
      ];

    console.log("this is object", object)
    console.log("this is object", defColor)
    const filterStartTime=timeArray.find((time)=>time.value==object.start_time)
    const filterEndTime=timeArray.find((time)=>time.value==object.end_time )
    console.log(filterEndTime,"here it is")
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

    const [latitude, setLatitude] = useState(object.latitude)
    const [longitude, setLongitude] = useState(object.longitude)
    const [address, setAddress] = useState()
    const [address2, setAddress2] = useState({
        label: object.address,
        value: { description: object.address },
    })
    const [color, setColor] = useState(object.color)
    const [title, setTitle] = useState(object.title)
    const [viewTitle, setviewTitle] = useState(object.title)
    const [shiftDate, setShiftdate] = useState(object.date)
    const [tempshiftDate, setTempshiftDate] = useState('')
    // const [startTime, setstartTime] = useState(object.start ? object.start : new Date(currentDate1))
    const [startTime, setstartTime] = useState(filterStartTime)
    // const [endTime, setendTime] = useState(object.end ? object.end : new Date(currentDate2))
    const [endTime, setendTime] = useState(filterEndTime==undefined ? { label: '12:00 am', value: '00:00:00' } : filterEndTime)
    const [isfullDay, setIsFullday] = useState(object.full_day == "1" ? true : false)
    const [hideShow, setHideShow] = useState(object.hide == "1" ? true : false)

    const [isGeoFence, setIsGeoFence] = useState(object.isGeoFense)
    const [draft, setDraft] = useState(object.draft == "1" ? true : false)
    const [addLoading, setAddLoading] = useState(false)
    const [selectedUsers, setselectedUsers] = useState([])
    const [rotaUsers, setrotaUsers] = useState({})
    const [selectedDate, setSelectedDate] = React.useState(object.date);
    const [myDefUser, setMydefUser] = React.useState();
    const [defaultColor,setDefaultColor ] = React.useState(defColor);
    const [reCureDeleteModal,setReCureDeleteModal]=useState(false)
    const [reCureEditModal,setReCureEditModal]=useState(false)
    const [deleteConfirmation,setDeleteConfirmation]=useState(false)
 console.log()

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
       const rescor= allUsers?.find((item)=>item.id==object.user_id)
    console.log("allUsers", rescor)

       setMydefUser(rescor)
        setSelectedDate(object.date);
        setstartTime(filterStartTime)
        setendTime(filterEndTime==undefined ? { label: '12:00 am', value: '00:00:00' } : filterEndTime)
        // setIsFullday(object.isFullDay)
        setTitle(object.title)
        setviewTitle(object.title)
        setIsGeoFence(object.isGeoFense)
        if(defColor){
            setDefaultColor(defColor)
        }else{
            setDefaultColor({})

        }
        setAddress(object.address)
        setDraft(object.draft == "1" ? true : false)
        setIsFullday(object.full_day == "1" ? true : false)
        setHideShow(object.hide == "1" ? true : false)
        setColor(object.color)
        setLatitude(object.latitude)
        setLongitude(object.longitude)
        console.log(object.latitude,'lognigigig')
        console.log(object.longitude,'lognigigig')
       if(object.latitude && object.longitude){
        getDefaultLocationName(object.latitude,object.longitude)
       }
    }, [object.date, object.start, object.end, object.title, object.isGeoFense, object.address, object.color,object.latitude,object.longitude,defColor]);

///for scroll in view of selected time

    const [selectedElement, setSelectedElement] = useState(null);
    const onMenuOpen = () => {
        setTimeout(() => {
          const selectedEl = document.getElementsByClassName("MyDropdown__option--is-selected")[0];
          console.log(selectedEl,"this is selected Eleamnt")
          if (selectedEl) {
            setSelectedElement(selectedEl);
          }
        }, 15);
      };

    useEffect(() => {
        if (selectedElement) {
          selectedElement.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'start' });
        }
      }, [selectedElement]);


    useEffect(() => {
        getAllUsers()
    }, [])
    
    // On changes events
    const getAllUsers = () => {
        fetch(`${baseUrl}/mgmt/rotas/${rotaId}/assigned-users`, {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${authtoken}`,
          },
        })
          .then((res) => res.json())
    
          .then((data) => {
    
            let tempArray = [];
            data.payload.forEach((item, index) => {
              tempArray.push({
                label: item.first_name,
                value: item.id
              })
            });
            console.log("getAllUsers", tempArray)
       const lastdata=tempArray.find((item)=>item.value==object.user_id)
       console.log(lastdata,"last")
            setrotaUsers(lastdata)
            // setUsersList2(data.payload)
          })
          .catch((err) => {
    
            console.log(err);
          });
      };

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



    const saveEvent = (future) => {
        if(isGeoFence==1){
            if(latitude==null || latitude==null){
             return toast.error('Please Select Location');
            }
         }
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
            title: title ,
            date: tempshiftDate ? formatedDate2 : object.date,
            full_day: 0,
            // start_time: !isfullDay && formetTime(startTime),
            // end_time: !isfullDay && formetTime(endTime),
            start_time:startTime.value,
            end_time: !isfullDay && endTime.value,
            geo_fence: isGeoFence ? 1 : 0,
            color: color,
            latitude: isGeoFence ? latitude : null,
            longitude: isGeoFence ? longitude : null,
            address: isGeoFence ? address : null,
            draft: draft ? 1 : 0,
      hide_time:hideShow==true?1:0,
      future_shifts_edit:future,
      offline:false


        }


        const data2 = {
            user_id: object.user_id,
            title: title,
            date: tempshiftDate ? formatedDate2 : object.date,
            full_day: 1,
            color: color,
            geo_fence: isGeoFence ? 1 : 0,
            latitude: isGeoFence ? latitude : null,
            longitude: isGeoFence ? longitude : null,
            address: isGeoFence ? address : null,
            draft: draft ? 1 : 0,
             hide_time:hideShow==true?1:0,
            future_shifts_edit:future,
            // start_time:"00:00:00",
            start_time:startTime.value,
            offline:false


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
                    setDefaultColor('')
                    setReCureEditModal(false)
                    setAddLoading(false)
                    hideDrawer()
                    reload()
                    toast.success(data.metadata.message)
                } else if (!data.metadata.success) {
                    setAddLoading(false)
                    if (toString.call(data.metadata.message) == "[object Object]") {
                        const errorMessageArray = Object.values(
                          data.metadata.message
                        ).flatMap((messages) => messages);
                        errorMessageArray.forEach((message) => toast.error(message));
                      } else if (toString.call(data.metadata.message) == "[object Array]") {
                        Object.values(data.metadata.message).map((msg) => {
                          toast.error(msg);
                        });
                      } else {
                        toast.error(data.metadata.message);
                      }
      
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
        setAddLoading(true)
            fetch(`${baseUrl}/mgmt/rota-shifts/${object.id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${authtoken}`,
                }
            }).then(res => res.json())
                .then((data) => {
        setAddLoading(false)
                    if (data.metadata.success) {
                        toast.success(data.metadata.message)
                        setReCureDeleteModal(false)
                        setDeleteConfirmation(false)
                        hideDrawer()
                        reload()
                    } else if (!data.metadata.success) {
                        Object.values(data.metadata.message).map(msg => {
                            toast.error(msg)
                        })
                    }
                })
        
      
    }
    const removeFutureShift = () => {
    
        fetch(`${baseUrl}/mgmt/delete-future-shifts/${object.id}`, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${authtoken}`,
            }
        }).then(res => res.json())
            .then((data) => {
                if (data.metadata.success) {
                    toast.success(data.metadata.message)
                    setReCureDeleteModal(false)
                    hideDrawer()
                    reload()
                } else if (!data.metadata.success) {
                    Object.values(data.metadata.message).map(msg => {
                        toast.error(msg)
                    })
                }
            })
    
  
}



const handleClose=()=>{
    setReCureDeleteModal(false)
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
    const colorOptions = [
        { value: '#FF0000', label: 'Red' },
        { value: '#00FF00', label: 'Green' },
        { value: '#0000FF', label: 'Blue' },
        { value: '#FF69B4', label: 'HotPink' },
        { value: '#FFA07A', label: 'LightSalmon' },
        { value: '#BDB76B', label: 'DarkKhaki' },
        { value: '#663399', label: 'RebeccaPurple' },
        { value: '#32CD32', label: 'LimeGreen' },
        { value: '#6B8E23', label: 'OliveDrab' },
        { value: '#48D1CC', label: 'MediumTurquoise' },
        { value: '#5F9EA0', label: 'CadetBlue' },
      ];
      const CustomOption = ({ innerProps, label, data }) => (
        <div {...innerProps} style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              padding: 10,
              backgroundColor: data.value,
              width: '20px',
              margin: 10,
              height: '20px',
              marginRight: '10px',
              borderRadius: 10,
    
            }}
          ></div>
          <div>{label}</div>
        </div>
      );
    
      // Custom value component to display color and label
      const CustomValue = ({ innerProps, label, data }) => (
        <div {...innerProps} style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              backgroundColor: data.value,
              width: '20px',
              height: '20px',
              padding: 10,
              margin: 10,
              marginRight: '10px',
              borderRadius: 10,
    
            }}
          ></div>
          {label}
        </div>
      );
    
      // Function to format the option label
      const formatOptionLabel = ({ label, value }) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              padding: 10,
              backgroundColor: value,
              margin: 10,
              width: '20px',
              height: '20px',
              marginRight: '10px',
            }}
          ></div>
          {label}
        </div>
      );
      const selectProps = {
        mode: 'multiple',
        style: {
          width: '100%',
        },
        value: myDefUser?.first_name,
        options: [],
        onChange: (newValue) => {
    
          setselectedUsers(newValue);
        },
        placeholder: 'Select Users...',
        maxTagCount: 'responsive',
      };
      console.log(rotaUsers,"usered")
      const getDefaultLocationName = async (defaultLatitude,defaultLongitude) => {
        try {
          const response = await fetch(

            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${defaultLatitude},${defaultLongitude}&key=AIzaSyAwElRh57Tzj0OJJDr1VzLGXF1Xm6pcnUg`
            // `https://maps.googleapis.com/maps/api/geocode/json?latlng=${defaultLatitude},${defaultLongitude}AIzaSyAwElRh57Tzj0OJJDr1VzLGXF1Xm6pcnUg`
            
          );
          const data = await response.json();
    
          if (data.results.length > 0) {
            const locationName = data.results[0].formatted_address;
            setAddress(locationName);
          }
        } catch (error) {
          console.error('Error fetching location name:', error);
        }
      };
      const handleKeyDown = (event) => {
          event.preventDefault();
      };
      console.log(address,'add')

    
    
    return (
        <>
          <Drawer
            // title={currentDate}
            width={420}
            className='addDrawer'
            onClose={() =>{ 
                setDefaultColor(null);
                setDraft(false)
                setColor('')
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
                              <div className="d-flex align-items-center col-md-12">
                              <span>Show Time</span>
                                        <Switch
                                            checked={hideShow}
                                            defaultChecked={object.hide}
                                            className='ml-3'
                                            onChange={(checked) => setHideShow(checked)}
                                        />
                </div>
                            <MuiPickersUtilsProvider utils={DateFnsUtils}>

                                <div className='row d-flex justify-content-around m-3'>
                                    <div className='d-flex align-items-center col-md-8'>
                                        {/* <span>Date</span> */}
                                        <KeyboardDatePicker
                                        disablePast={true}
                                            // clearable={false}
                                            // allowKeyboardControl={false}
                                            onKeyDown={handleKeyDown}
                                            disableToolbar
                                            variant="inline"
                                            format="MM/dd/yyyy"
                                            margin="normal"
                                            id="date-picker-inline"
                                            label="Date"
                                            value={selectedDate}
                                            onChange={handleDateChange}
                                            KeyboardButtonProps={{
                                                'aria-label': 'change date',
                                            }}
                                        />
                                       {/* <RangePicker /> */}

                                    </div>
                                    <div className='d-flex align-items-center col-md-4'>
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

                                    <div className='col-md-6'>
                                        {/* <KeyboardTimePicker
                                            // disabled={isfullDay}
                                            margin="normal"
                                            id="start-time-picker"
                                            label="Start Time"
                                            value={startTime ? startTime : new Date(currentDate1)}
                                            onChange={(date) => onChangeStartTime(date)}
                                            KeyboardButtonProps={{
                                                'aria-label': 'change time',
                                            }}
                                        /> */}
                                        <div>
<lable>Start Time</lable>
</div>
<div>
<Select
onMenuOpen={onMenuOpen}
// defaultValue="lucy"
      style={{ width: 120 }}
      onChange={(e) => onChangeStartTime(e)}
      options={timeArray}
      value={startTime}
      className="MyDropdown"
      classNamePrefix="MyDropdown"
    />
</div>
                                    </div>
                                    <div className='col-md-6'>
                                    <div>
<lable>End Time</lable>
</div>
<div>
<Select
onMenuOpen={onMenuOpen}
isDisabled={isfullDay}
      style={{ width: 120 }}
      onChange={(e) => onChangeEndTime(e)}
      options={timeArray}
      value={endTime}
      className="MyDropdown"
      classNamePrefix="MyDropdown"
    />
</div>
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
                                <div className="row d-flex justify-content-around m-3 mt-5">
                <div className="col-md-12">
                  <label>Users <span className='text-danger'></span></label>
                  {/* <Select
                    options={rotaUsers}
                    onChange={(users) => setselectedUsers(users)}
                    allowClear
                    isMulti

                    mode="multiple"
                    defaultValue={selectedUsers}
                  /> */}
                  <AntSelect
                  disabled={true}
                    {...selectProps}
                  />
                </div>
              </div>

              <div>
                <div className="row d-flex justify-content-around m-3 mt-5">
                  <div className="col-md-12">

                    <label>Shift Color</label>
                    <Select
                      defaultValue={defColor==undefined ? '' : defColor}
                      value={defaultColor}
                      onChange={(e) => {
                        setDefaultColor(e)
                        setColor(e.value)}}
                      options={colorOptions}
                      components={{ Option: CustomOption, SingleValue: CustomValue }}
                      formatOptionLabel={formatOptionLabel}
                    />
                    {/* <AntSelect
                      options={colorOptions}
                      optionLabelProp="label"
                      className="custom-dropdown"
                      // dropdownClassName="custom-dropdown"
                    >
                      {colorOptions.map((option) => (
                        <div>
                          <div>circle</div>
                          <div>{option.label}</div>
                        </div>
                        // <CustomOption
                        //   key={option.value}
                        //   value={option.value}>
                        //   {option.label}
                        // </CustomOption>
                      ))}
                    </AntSelect> */}
                  </div>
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

                                    {/* <div className='d-flex align-items-center col-md-4'>
                                       
                                        <span>Shift Color</span>
                                        <input value={color} onChange={(e) => setColor(e.target.value)} type={'color'} />
                                    </div> */}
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
                                    isGeoFence &&  address !=undefined &&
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
                                                
                                                    defaultInputValue:address,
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
                                        onClick={()=>{
                                            if(object.isRe){
                                                setReCureEditModal(true)
                                           }else{
                                            saveEvent(0)
                                           }
                                        }
                                        }
                                        type="primary" success>
                                        Update
                                    </Button>
                                      :
                                      null
                                    }
                                   {
                                        PremissionChecker(user,'rota_shift.delete')?
                                    <Button
                                        onClick={()=>{
                                            if(object.isRe){
                                                setReCureDeleteModal(true)
                                           }else{
                                            setDeleteConfirmation(true)
                                           }
                                        }
                                        }
                                        type="primary" danger>
                                        Delete
                                    </Button>
                                       :
                                       null
                                     }

                                    <Button
                                        onClick={() =>{ 
                                            setDefaultColor(null);
                                            setDraft(false)
                                            setColor('')
                                            setIsFullday(object.full_day == "1" ? true : false)
                                            hideDrawer()}}
                                            type="dashed" success >
                                        Cancel
                                    </Button>
                                </div>
                            </MuiPickersUtilsProvider>
                        </>

            }


        </Drawer>
              <DeleteRecureModal futureDelete={removeFutureShift} singleDelete={removeEvent} open={reCureDeleteModal} close={handleClose}/>
              
              <DeleteShift handleDelete={removeEvent}  open={deleteConfirmation} close={()=>setDeleteConfirmation(false)}/>
              <UpdateRecureModal singleUpdate={saveEvent} updateOpen={reCureEditModal} updateClose={()=>setReCureEditModal(false)}/>

        </>

      
    )
}

export default EditDrawer