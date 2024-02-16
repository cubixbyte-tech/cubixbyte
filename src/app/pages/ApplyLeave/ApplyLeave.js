import React, { useEffect, useState } from 'react'
import { Card, CardBody, CardHeader, CardHeaderToolbar } from '../../../_metronic/_partials/controls'
import "./applyleave.css"
import { baseUrl } from '../../../services/config'
import { DatePicker, Space } from 'antd';
import { useLocation } from 'react-router-dom'
import moment from 'moment';
import toast from 'react-hot-toast';

const { RangePicker } = DatePicker;


const ApplyLeave = () => {
    let location = useLocation();
    const myUser = location.state;
    const authtoken = localStorage.getItem("userToken");


    const [list, setList] = useState([])
    const [leaveType, setLeaveType] = useState("")
    const [startDate, setStartDate] = useState("")
    const [endDate, setEndDate] = useState("")
    const [note, setNote] = useState("")


    const [fromDate, setFromDate] = useState(null);
    const [fromDateObj, setFromDateObj] = useState(new Date());
    const [toDate, settoDate] = useState(null);
    const [toDateObj, settoDateObj] = useState(new Date());
    const [leaveDuration, setLeaveDuration] = useState(0);
    const [leaveDurationList, setLeaveDurationList] = useState([]);
    const [workPatternDataObject, setWorkPatternDataObject] = useState({});



    console.log('myUser', myUser)


    useEffect(() => {
        getHoliDaysTypes()
    }, [])

    const getHoliDaysTypes = () => {
        fetch(`${baseUrl}/asset/leave-types`, {
            method: "GET",
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.metadata.success) {
                    if (data.payload) {
                        setList(data.payload);
                    }
                }
            })
            .catch((err) => {
                console.log(err);
            });
    };






    const calculateWorkingDays = (startDate, endDate, workPattern) => {
        let currentDay = moment(startDate);
        let workingDays = 0;

        while (currentDay.isSameOrBefore(endDate)) {
            const dayOfWeek = currentDay.format('dddd').toLowerCase();

            if (workPattern[dayOfWeek] === 1) {
                workingDays++;
            }

            currentDay.add(1, 'day');
        }

        return workingDays;
    };

    const handleDateChange = (dates) => {
        const [start, end] = dates;
        setStartDate(start);
        setEndDate(end);

        // Calculate leave duration based on working days
        const leaveDuration = calculateWorkingDays(start, end, myUser.work_pattern);
        setLeaveDuration(leaveDuration);

    };



    const handleApplyLeave = () => {
        fetch(`${baseUrl}/mgmt/apply-user/${myUser.id}/leave-application`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + authtoken,
            },
            body: JSON.stringify({
                leave_type_id: leaveType,
                start_date: moment(fromDateObj).format("YYYY-MM-DD"),
                end_date: moment(toDateObj).format("YYYY-MM-DD"),
                leaves: leaveDuration,
                working_day: true,
                note: note,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.metadata.success) {
                    toast.success(data.metadata.message)
                } else if (!data.metadata.success) {
                    // if (Array.isArray(data.metadata.message)) {
                        Object.values(data.metadata.message).map(err => {
                            toast.error(err)
                        })
                    // } else {
                    //     toast.error(data.metadata.message)
                    // }
                }
            }).catch(err => {
                toast.error('Something went wrong!')
            })
    }



    return (
        <>
            <Card>
                <CardHeader title="Apply">
                    <CardHeaderToolbar>
                    </CardHeaderToolbar>
                </CardHeader>
                <CardBody>
                    <div className='container'>
                        <div className='row'>

                            <div className='col-md-5'>
                                <label>
                                    <b>Select Leave Type</b>
                                </label>
                                <select
                                    onChange={(e) => setLeaveType(e.target.value)}
                                    className="form-control"
                                    style={{ height: 40 }}
                                    aria-label="Default select example"
                                >
                                    <option selected value="">
                                        Select..
                                    </option>
                                    {
                                        list.map((item) => (
                                            <option value={item.id}>{item.name}</option>
                                        ))
                                    }
                                </select>
                            </div>
                            <div className='col-md-5'>
                                <div>
                                    <label>
                                        <b>Select Start and End Date</b>
                                    </label>
                                </div>
                                <RangePicker onChange={(e, value) => {
                                    console.log("ffff", value); //  ['2024-02-16', '2024-02-19']
                                    handleDateChange(value)
                                }} style={{ width: "100%", height: "40px" }} />
                            </div>
                            <div className='col-md-2'>
                                <div className='btn btn-primary mt-9' style={{ width: "100%" }}>Total Leaves {leaveDuration} </div>
                            </div>
                            <div className='col-md-12 mt-2'>
                                <label>
                                    <b>Add Note</b>
                                </label>
                                <textarea
                                    onChange={(e) => setNote(e.target.value)}
                                    className='form-control' placeholder='Add Note' style={{ height: "100px", width: "100%" }}></textarea>
                            </div>
                        </div>
                        <div className='submit-button-leaver'>
                            <button className='btn btn-secondary'>Cancel</button>
                            <button onClick={() => handleApplyLeave()} className='btn btn-primary mx-2'>Submit</button>
                        </div>
                    </div>
                </CardBody>
            </Card>
        </>
    )
}

export default ApplyLeave