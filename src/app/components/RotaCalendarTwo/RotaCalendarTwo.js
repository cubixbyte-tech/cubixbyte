import React, { useState, useMemo, useRef } from 'react';
import '@mobiscroll/react/dist/css/mobiscroll.min.css';
import { Eventcalendar, } from '@mobiscroll/react';
// import { Drawer } from '@material-ui/core';
import './styles.css'
import { PlusOutlined } from '@ant-design/icons';
import { TimePicker, Switch as AntdSwitch, Col, DatePicker, Drawer, Popover, Input, Spin, Select, Space, Button } from 'antd';
import dayjs from 'dayjs';
import { useEffect } from 'react';
import { baseUrl } from '../../../services/config';
import { toast } from 'react-hot-toast';
import collect from 'collect.js';
import EditDrawer from '../EditDrawer/EditDrawer';
import {
    MuiPickersUtilsProvider,
    KeyboardTimePicker,
    KeyboardDatePicker,
} from '@material-ui/pickers';
import DateFnsUtils from '@date-io/date-fns';
import moment from 'moment';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Switch from '@material-ui/core/Switch';
import GooglePlacesAutocomplete, { geocodeByPlaceId } from 'react-google-places-autocomplete';
import ConfirmModal from '../ConfirmModal/ConfirmModal';
import ColorPicker from '../ColorPicker/ColorPicker';
import { Avatar } from '@material-ui/core';
import { PremissionChecker } from '../../../services/PremissionChecker';
import { useSelector } from 'react-redux';


const { Option } = Select;
const { TextArea } = Input;


function RotaCalendarTwo({ rotaId, usersList, eventList, reloadRota }) {
    const [userDataList, setUserDataList] = useState([])
    useEffect(() => {
        let newUsers = usersList;
        usersList.map((userone, userIndex) => {
            userone["name"] = `${userone.first_name} ${userone.last_name}`;
            userone["colors"] = Math.floor(Math.random() * 16777215).toString(16);
            newUsers[userIndex] = userone;
        });
        setUserDataList(newUsers)
    }, [])




    var currentDate1 = new Date();

    currentDate1.setHours(9);
    currentDate1.setMinutes(0);
    currentDate1.setSeconds(0);

    var currentDate2 = new Date();

    currentDate2.setHours(18);
    currentDate2.setMinutes(0);
    currentDate2.setSeconds(0);




    const authtoken = localStorage.getItem("userToken");


    const [onLeaveToday, setOnLeaveToday] = useState(false)
    const [confirmModal, setConfirmModal] = useState(false)
    const [latitude, setLatitude] = useState(null)
    const [longitude, setLongitude] = useState(null)
    const [address, setAddress] = useState('')
    const [color, setColor] = useState('')
    const [selectedId, setSelectedId] = useState('')
    const [view, setView] = React.useState('month');
    const [selectedObject, setSelectedObject] = useState({})
    const [editDrawerModal, setEditDrawerModal] = useState(false)
    const [search, setSearch] = useState("")
    const user = useSelector(state => state.user.user)
    const [calView, setCalView] = React.useState(
        {
            calendar: { labels: true }
        }
    );


    const changeView = (event) => {
        let calView;

        switch (event.target.value) {
            case 'year':
                calView = {
                    calendar: { type: 'year' }
                }
                break;
            case 'month':
                calView = {
                    calendar: { labels: true }
                }
                break;
            case 'week':
                calView = {
                    schedule: { type: 'week' }
                }
                break;
            case 'day':
                calView = {
                    schedule: { type: 'day' }
                }
                break;
            case 'agenda':
                calView = {
                    calendar: { type: 'week' },
                    agenda: { type: 'week' }
                }
                break;
        }

        setView(event.target.value);
        setCalView(calView);
    }
    //loading states

    const [isLoading, setIsLoading] = useState(false)
    const [addLoading, setAddLoading] = useState(false)
    const [isGeoFence, setIsGeoFence] = useState(false)
    const [draft, setDraft] = useState(false)

    // shift states
    const [title, setTitle] = useState('')
    const [isDrawerOpen, setIsDrawerOpen] = useState(false)
    const [shiftDate, setShiftdate] = useState()
    const [startTime, setstartTime] = useState(new Date(currentDate1.getTime()))
    const [endTime, setendTime] = useState(new Date(currentDate2.getTime()))
    const [isfullDay, setIsFullday] = useState(false)
    const [selectedResource, setSelectedResource] = useState('')
    const [isEdit, setIsEdit] = useState()
    const [type, setType] = useState('week')
    const [theme, setTheme] = useState('light')

    const [currentDate, setCurrentDate] = useState('')


    const [dataPayload, setDataPayload] = useState([])


    // api data states

    // const [eventList, setEventList] = useState([])

    // const [usersList, setUsersList] = useState([])



    useEffect(() => {
        // getRotaCalendar()
    }, [])


    const getColor = () => {
        let color = ''

        color = Math.floor(Math.random() * 16777215).toString(16)
        return color
    }

    const getRotaCalendar = (start_date, end_date) => {
        setIsLoading(true)
        fetch(`${baseUrl}/mgmt/rotas/${rotaId}/start-date/2023-01-01/end-date/2023-03-20/web-calendar`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${authtoken}`,
            }
        }).then(res => res.json())
            .then((data) => {
                console.log('api list', data.payload)
                setDataPayload(data.payload)
                // const eventsArray = data.payload.flatMap(user => {
                //     const shifts = (user.rota_shifts.length > 0 && user.rota_shifts[0].shifts) || [];
                //     return shifts.map(shift => ({
                //         start: `${shift.date}T${shift.start_time}`,
                //         end: shift.full_day ? null : `${shift.date}T${shift.end_time}`,
                //         title: shift.title,
                //         resource: user.id
                //     }));
                // });
                // const usersArray = data.payload.map(user => ({
                //     id: user.id,
                //     name: `${user.first_name} ${user.last_name}`,
                //     color: user.color
                // }));
                let newShifts = data.payload.shifts

                data.payload.shifts.map((userone, userIndex) => {
                    userone['resource'] = parseInt(userone.user_id)
                    userone['start'] = `${userone.date}T${userone.start_time ? userone.start_time : '00:00:00'}`
                    userone['end'] = `${userone.date}T${userone.end_time ? userone.end_time : '00:00:00'}`
                    userone['isFullDay'] = userone.full_day == "1" ? Boolean(true) : Boolean(false)
                    userone['isGeoFense'] = userone.geo_fence == "1" ? Boolean(true) : Boolean(false)
                    // userone['color'] = `#${getColor()}`

                    // userone['timeShow'] = `${userone.title}`
                    userone['allDay'] = userone.full_day == "1" ? Boolean(true) : Boolean(false)
                    newShifts[userIndex] = userone
                })
                let newUsers = data.payload.users

                data.payload.users.map((userone, userIndex) => {
                    userone["name"] = `${userone.first_name} ${userone.last_name}`;
                    userone["colors"] = Math.floor(Math.random() * 16777215).toString(16);
                    newUsers[userIndex] = userone;
                });


                console.log("ye shifts hain", newShifts);
                console.log("ye users hain", newUsers);

                // setEventList(newShifts)
                // setUsersList(newUsers)
                setIsLoading(false)



            }).catch(err => {
                console.log(err);
                setIsLoading(false)

            })

    }



    const [myEvents, setMyEvents] = useState([
        {
            start: '2023-02-02T00:00',
            end: '2023-02-05T00:00',
            title: 'Shift one',
            resource: 1,
        },
        {
            start: '2023-02-10T09:00',
            end: '2023-02-15T15:00',
            title: 'Event 2',
            resource: 3
        }, {
            start: '2023-02-12T00:00',
            end: '2023-02-14T00:00',
            title: 'Event 3',
            resource: 4
        }, {
            start: '2023-02-15T07:00',
            end: '2023-02-20T12:00',
            title: 'Event 4',
            resource: 5
        }, {
            start: '2023-02-03T00:00',
            end: '2023-02-10T00:00',
            title: 'Event 5',
            resource: 6
        }, {
            start: '2023-02-10T08:00',
            end: '2023-02-11T20:00',
            title: 'Event 6',
            resource: 7
        }, {
            start: '2023-02-22T00:00',
            end: '2023-02-28T00:00',
            title: 'Event 7',
            resource: 7
        }, {
            start: '2023-02-08T00:00',
            end: '2023-02-13T00:00',
            title: 'Event 8',
            resource: 15
        }, {
            start: '2023-02-25T00:00',
            end: '2023-02-27T00:00',
            title: 'Event 9',
            resource: 10
        }, {
            start: '2023-02-20T00:00',
            end: '2023-02-23T00:00',
            title: 'Event 10',
            resource: 12
        }])


    const [myResources, setMyResources] = useState([
        {
            id: 1,
            name: 'Muhammad Ahmad',
            color: '#e20000'
        }, {
            id: 2,
            name: 'Samiullah',
            color: '#76e083'
        }, {
            id: 3,
            name: 'Malik Ali',
            color: '#4981d6'
        }, {
            id: 4,
            name: 'Kamran shabbir',
            color: '#e25dd2'
        }, {
            id: 5,
            name: 'Gulraiz Zafar',
            color: '#1dab2f'
        }, {
            id: 6,
            name: 'Ghiyas Ch',
            color: '#d6d145'
        }, {
            id: 7,
            name: 'Resource G',
            color: '#34c8e0'
        }, {
            id: 8,
            name: 'Resource H',
            color: '#9dde46'
        }, {
            id: 9,
            name: 'Resource I',
            color: '#166f6f'
        }, {
            id: 10,
            name: 'Resource J',
            color: '#f7961e'
        }, {
            id: 11,
            name: 'Resource K',
            color: '#34c8e0'
        }, {
            id: 12,
            name: 'Resource L',
            color: '#af0000'
        }, {
            id: 13,
            name: 'Resource M',
            color: '#446f1c'
        }, {
            id: 14,
            name: 'Resource N',
            color: '#073138'
        }, {
            id: 15,
            name: 'Resource O',
            color: '#4caf00'
        }])


    const onEventClick = React.useCallback((args) => {
        const event = args.event;

        console.log(event);
        if (event?.completed == "1") {
            toast('Shif is completed you cannot edit it',
                {
                    icon: '👏',
                    style: {
                        borderRadius: '10px',
                        background: event.color == null ? "black" : event.color,
                        color: '#fff',
                    },
                }
            );
        } else {
            setIsEdit(true)
            setSelectedId(event.id)
            setSelectedObject(event)
            // setShiftdate(event.date)
            // setstartTime(event.start)
            // setendTime(event.end)
            // setTitle(event.title)
            setEditDrawerModal(true)
        }
    }, [])

    const onClickCell = React.useCallback((args) => {
        checkIfUseronLeave(args)
        setIsEdit(false)
        console.log(new Date(args.date));
        setSelectedResource(args.resource)
        let dd = new Date(args.date)
        let fd = new Intl.DateTimeFormat('en-us', {
            dateStyle: 'full',
        })
        setCurrentDate(fd.format(dd))
        setShiftdate(args.date)
        let newD = `${new Date(args.date).getFullYear()}-${new Date(args.date).getMonth() + 1}-${new Date(args.date).getDate()}`
        console.log(dayjs(args.date, 'YYYY:MM:DD'));
        if(PremissionChecker(user,'rota_shift.create')){
        setIsDrawerOpen(true)
    }else{
        toast.error('Do not have permission to create rota shift.')
      }
    }, [])



    const checkIfUseronLeave = (event) => {


        let newDate = moment(event.date).format('YYYY-MM-DD')
        fetch(`${baseUrl}/mgmt/asset/users/${event.resource}/on-leave/date/${newDate}`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${authtoken}`,
            }
        }).then(res => res.json())
            .then((data) => {
                setOnLeaveToday(data?.payload?.has_leave)
            }).catch(err => {
                console.log(err)
            })

    }


    const onChangeDate = (date, dateString) => {
        console.log(date);
        setShiftdate(dateString)
    }

    const onChangeStartTime = (time) => {

        setstartTime(time)
    };


    const onChangeEndTime = (time) => {
        console.log(time);
        setendTime(time)

    };


    const CheckerEvent = () => {

        if (onLeaveToday) {
            setConfirmModal(true)
        } else {
            setConfirmModal(false)
            saveEvent()
        }

    }





    const saveEvent = () => {

        setConfirmModal(false)
        // let arr = [...myEvents]
        // // let findUser = myResources.find(user=>user.id == )
        // let start1 = `${shiftDate}T${startTime}`
        // let end1 = `${shiftDate}T${endTime}`
        // arr.push({
        //     start: start1,
        //     end: end1,
        //     title: title,
        //     resource: selectedResource
        // })


        // setMyEvents(arr)
        // setIsDrawerOpen(false)
        // clearStates()
        setAddLoading(true)


        let formatedDate = moment(shiftDate).format('YYYY-MM-DD')
        let formatedStartTime = moment(startTime).format('HH:mm:ss')
        let formatedEndTime = moment(endTime).format('HH:mm:ss')


        const data = {
            user_id: selectedResource,
            title: title,
            date: formatedDate,
            full_day: 0,
            start_time: formatedStartTime,
            end_time: formatedEndTime,
            color: color,
            geo_fence: isGeoFence ? 1 : 0,
            latitude: isGeoFence ? latitude : null,
            longitude: isGeoFence ? longitude : null,
            address: isGeoFence ? address : null,
            draft: draft ? 1 : 0

        }

        let s = `${new Date(startTime).getHours()}:${new Date(startTime).getMinutes()}:${new Date(startTime).getSeconds()}`
        let e = `${new Date(endTime).getHours()}:${new Date(endTime).getMinutes()}:${new Date(endTime).getSeconds()}`

        const data2 = {
            user_id: selectedResource,
            title: title,
            date: formatedDate,
            full_day: 1,
            color: color,
            geo_fence: isGeoFence ? 1 : 0,
            latitude: isGeoFence ? latitude : null,
            longitude: isGeoFence ? longitude : null,
            address: isGeoFence ? address : null,
            draft: draft ? 1 : 0
            // start_time: startTime,
            // end_time: !isfullDay && endTime
        }

        console.log(data);
        console.log(data2);

        let url = `${baseUrl}/mgmt/rotas/${rotaId}/rota-shifts`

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
                    // getRotaCalendar()
                    reloadRota()
                    setIsDrawerOpen(false)
                    setShiftdate('')
                    setIsFullday(false)
                    setstartTime(currentDate1.getTime())
                    setendTime(currentDate2.getTime())
                    setTitle('')
                    setConfirmModal(false)
                } else if (!data.metadata.success) {
                  
                        toast.error(data.metadata.message)
                        setAddLoading(false)
            
                } else {
                    toast.error(`Something went wrong`)
                    setAddLoading(false)

                }
            }).catch(err => {
                console.log(err)
                setAddLoading(false)
            })

    }

    const removeEvent = () => {
        let arr = [...myEvents]
        // let findUser = myResources.find(user=>user.id == )
        // arr.push({
        //     start: '2023-02-15T09:00',
        //     end: '2023-02-15T06:00',
        //     title: title,
        //     resource: 1
        // })
        // setMyEvents(arr)
        // setIsDrawerOpen(false)
    }



    // const clearStates = () => {
    //     setShiftdate('')
    //     setstartTime('')
    //     setendTime('')
    // }

    const handleDateChange = (date) => {
        console.log(date);
        setShiftdate(date);
    };


    function renderEventContent(event) {
        // Customize this function to render your own component for each event
        return (
            <div>
                <p>{event.title}2</p>
                <p>{event.start.toLocaleString()}</p>
            </div>
        );
    }




    console.log('address', address);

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


    const renderCurrentLocationSuggestion = () => {
        return (
            <div className="autocomplete-item" onClick={() => navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);
                },
                (error) => console.log("Error", error)
            )}>
                <span className="autocomplete-icon">&#9679;</span>
                <span className="autocomplete-text">Use current location</span>
            </div>
        );
    };


    const getHourseToString = () => {
        const sTime = moment(startTime);
        const eTime = moment(endTime);

        const duration = moment.duration(eTime.diff(sTime));
        const formattedDuration = moment.utc(duration.asMilliseconds()).format('HH:mm [hours]');
        return formattedDuration
    }
    const dataSearch = usersList.filter((user) => {
        let text2 = search.toLowerCase()
        const usered = text2 ? user?.name?.toLowerCase().includes(text2) : true;
        return usered
    
      });

    return (
        <div className=''>

            <div className='row'>
                <div className='col-md-2 m-2'>
                    <label><strong>Search</strong></label>
                    <input onChange={(e) => setSearch(e.target.value)} placeholder='Search Users' className='form-control' />
                </div>
                <div className='col-md-2 m-2'>
                    <label><strong>View</strong></label>
                    <select
                        className='form-control'
                        defaultValue={'week'}
                        onChange={(e) => setType(e.target.value)}
                    >
                        <option value={'day'}>Day</option>
                        <option value={'week'}>Week</option>
                        <option value={'month'}>Month</option>
                    </select>
                </div>
                <div className='col-md-2 m-2'>
                    <label><strong>Theme</strong></label>
                    <select
                        className='form-control'
                        onChange={(e) => setTheme(e.target.value)}
                    >
                        <option value={''}>Select Theme</option>
                        <option value={'dark'}>Dark</option>
                        <option value={'light'}>Light</option>
                    </select>
                </div>

            </div>

            {
                isLoading ?
                    <div>

                        <Spin tip="Loading" size="large">
                            <div className="content" />
                        </Spin>
                    </div>
                    :
                    <div
                        style={{ width: '100%', height: '73vh' }}
                    >

                        <Eventcalendar
                            // height={'100%'}
                            width={'100%'}
                            theme="ios"
                            calendarHeight={200}
                            themeVariant={theme}
                            view={{
                                timeline: {
                                    type: type,
                                    eventList: true,

                                },
                                // schedule:{
                                //     type:'week',
                                //     days:true,
                                // }
                            }}
                            onCellClick={onClickCell}
                            data={eventList}

                            // dragToMove
                            // dragToResize
                            // dragToCreate
                            // clickToCreate
                            dragTimeStep={2}
                            eventDelete={true}
                            renderScheduleEvent={(eventdata) => (
                                <div
                                    style={eventdata?.original.draft == "1" ? { backgroundColor: "#fff", border: "1px solid red" } : { backgroundColor: eventdata.color[0] != "#" ? "black" : eventdata.color }}
                                    className="event-card"
                                >
                                    {console.log(eventdata, "this is draf")}

                                    {/* {console.log(eventdata)} */}
                                    <p
                                        style={eventdata?.original.draft == "1" ? { color: "black" } : { color: "#fff" }}
                                    >
                                        {" "}
                                        {eventdata.allDay
                                            ? eventdata.allDayText
                                            : `${eventdata.start}-${eventdata.end}`}
                                    </p>
                                    <strong style={eventdata?.original.draft == "1" ? { color: "black" } : { color: "#fff" }}>{eventdata.title.slice(0, 15)}</strong>
                                    {/* <strong>{eventdata.draft}</strong> */}
                                </div>

                            )}
                            renderResource={(resource) => (
                                <Popover
                                    placement={"right"}
                                    content={<span>{resource.name}</span>}
                                    title="Info"
                                    trigger="hover"
                                >
                                    <div className="mt-9">
                                        <div className="d-flex">
                                            <Avatar style={{ backgroundColor: `#${resource.colors}`, }} alt={resource?.name?.toUpperCase()} src="#" />
                                            {console.log(resource?.colors, "this is color")}
                                            <span className="mx-1 mt-3">{resource.name}</span>
                                        </div>
                                    </div>
                                </Popover>

                            )}
                            onEventClick={onEventClick}
                            // onCellClick={(args)=>console.log(args.)}
                            resources={dataSearch}
                            onMonthChange={(event) => console.log(event)}

                        />
                    </div>

            }

            <Drawer
                // title={currentDate}
                width={450}
                onClose={() => setIsDrawerOpen(false)}
                open={isDrawerOpen}
                bodyStyle={{
                    paddingBottom: 50,
                }}
                extra={
                    <Space>
                        <h3 className="text-center">New Shift:{currentDate}</h3>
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
                                            value={shiftDate}
                                            // defaultValue={new Date(object.date}
                                            // value={shiftDate ? shiftDate : new Date(object.start)}
                                            onChange={handleDateChange}
                                            KeyboardButtonProps={{
                                                'aria-label': 'change date',
                                            }}
                                        />
                                    </div>
                                    <div className='d-flex align-items-center col-md-6'>
                                        {/* <span>All day</span> */}
                                        {/* <AntdSwitch checked={isfullDay} className='ml-3' onChange={(checked) => setIsFullday(checked)} /> */}
                                        <FormControlLabel
                                            value="start"
                                            control={<Switch value={isfullDay} onChange={check => {
                                                console.log('Checking', check.target.checked)
                                                setIsFullday(check.target.checked)
                                            }}
                                                color="primary" />}
                                            label="All Day"
                                            labelPlacement="start"
                                        />

                                    </div>


                                </div>
                                <div className='row d-flex justify-content-around m-3 mt-5'>
                                    <div className='d-flex align-items-center col-md-5'>
                                        <KeyboardTimePicker
                                            // disabled={isfullDay}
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
                                    <div className='d-flex align-items-center col-md-5'>
                                        <KeyboardTimePicker
                                            margin="normal"
                                            disabled={isfullDay}
                                            id="end-time-picker"
                                            label="End Time"
                                            value={endTime}
                                            onChange={(date) => onChangeEndTime(date)}
                                            KeyboardButtonProps={{
                                                'aria-label': 'change time',
                                            }}
                                        />
                                    </div>
                                    <div className='d-flex align-items-center col-md-2'>
                                        <b>{getHourseToString().toLocaleUpperCase()}</b>
                                    </div>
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
                                        {/* <span>All day</span> */}
                                        {/* <AntdSwitch checked={isfullDay} className='ml-3' onChange={(checked) => setIsFullday(checked)} /> */}
                                        <FormControlLabel
                                            value="start"
                                            control={<Switch value={isGeoFence} onChange={check => {
                                                console.log('Checking', check.target.checked)
                                                setIsGeoFence(check.target.checked)
                                            }}
                                                color="primary" />}
                                            label="Geo Fence"
                                            labelPlacement="start"
                                        />

                                    </div>

                                    <div className='d-flex align-items-center col-md-4'>
                                        {/* <span>All day</span> */}
                                        {/* <AntdSwitch checked={isfullDay} className='ml-3' onChange={(checked) => setIsFullday(checked)} /> */}
                                        <span>Shift Color</span>

                                        <input onChange={(e) => setColor(e.target.value)} type={'color'} />
                                        {/* <ColorPicker
                                            // selectedColor={color}
                                            onChange={(e) => setColor(e)}

                                        /> */}
                                    </div>
                                    <div className='d-flex align-items-center col-md-4'>
                                        {/* <span>All day</span> */}
                                        {/* <AntdSwitch checked={isfullDay} className='ml-3' onChange={(checked) => setIsFullday(checked)} /> */}
                                        <FormControlLabel
                                            value="start"
                                            control={<Switch
                                                color="primary"
                                                value={draft} onChange={check => {
                                                    console.log('Checking', check.target.checked)
                                                    setDraft(check.target.checked)
                                                }}
                                            />

                                            }
                                            label="Draft"
                                            labelPlacement="start"
                                        />

                                    </div>
                                </div>
                                {
                                    isGeoFence &&
                                    <div className='row d-flex justify-content-around m-3 mt-5'>
                                        <div className='d-flex align-items-center col-md-12'>
                                            <GooglePlacesAutocomplete
                                                apiKey="AIzaSyAwElRh57Tzj0OJJDr1VzLGXF1Xm6pcnUg"
                                                selectProps={{
                                                    renderSuggestions: () => {
                                                        return (
                                                            <div>
                                                                <label>Current location</label>
                                                            </div>
                                                        )
                                                    },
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
                                    <Button
                                        onClick={() => CheckerEvent()}
                                        type="primary" success>
                                        Save
                                    </Button>


                                    <Button
                                        onClick={() => setIsDrawerOpen(false)}
                                        type="link" danger>
                                        Cancel
                                    </Button>
                                </div>
                            </MuiPickersUtilsProvider>
                        </>
                }


            </Drawer >


            {/* edit drawer majburi wala drawer */}


            <EditDrawer
                drawerVisible={editDrawerModal}
                hideDrawer={() => setEditDrawerModal(false)}
                object={selectedObject}
                reload={reloadRota}
                rotaId={rotaId}

            />


            <ConfirmModal
                modalVisible={confirmModal}
                hideModal={() => setConfirmModal(false)}
                onClickAnyWay={saveEvent}

            />




        </div >
    );
}

export default RotaCalendarTwo;



