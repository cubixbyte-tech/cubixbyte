import React, { useEffect, useState } from 'react'
import moment from "moment";


let apiData = [
    {
        "first_name": "System",
        "last_name": "User",
        "leaves": [
            {
                "day": "2023-01-03",
                "duration": "FULL_DAY",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-01-04",
                "duration": "FULL_DAY",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-01-05",
                "duration": "FULL_DAY",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-01-06",
                "duration": "FULL_DAY",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-01-07",
                "duration": "FULL_DAY",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-01-08",
                "duration": "FULL_DAY",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-01-09",
                "duration": "FULL_DAY",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-01-10",
                "duration": "FULL_DAY",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-02-05",
                "duration": "FULL_DAY",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-02-06",
                "duration": "FULL_DAY",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-02-07",
                "duration": "FULL_DAY",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-02-08",
                "duration": "FULL_DAY",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-02-09",
                "duration": "FULL_DAY",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            }
        ]
    },
    {
        "first_name": "kamran",
        "last_name": "shabbir",
        "leaves": [
            {
                "day": "2023-05-16",
                "duration": "FIRST_HALF",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-05-17",
                "duration": "SECOND_HALF",
                "type": {
                    "name": "Annual leave",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-01-25",
                "duration": "FIRST_HALF",
                "type": {
                    "name": "Lateness",
                    "icon_url": ""
                }
            },
            {
                "day": "2023-01-26",
                "duration": "SECOND_HALF",
                "type": {
                    "name": "Lateness",
                    "icon_url": ""
                }
            }
        ]
    }
]






function TestingCompo() {


    const yearsListArray = ["1", '2', '3', '4', '5', '6']

    let apiList = [
        {
            userName: "sami",
            leaves: [
                {
                    day: '2',
                },
                {
                    day: '10'
                }
            ]
        },
        {
            userName: "ahmad",
            leaves: [
                {
                    day: '14',
                },
                {
                    day: '3'
                }
            ]
        }
    ]


    const [getDays, setGetDays] = useState([])



    useEffect(() => {

    }, [])


    const datePusher = async () => {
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
    }


    const dataExtractor = async () => {

        let lengthCounter = apiList.length


        yearsListArray.map((item) => {

        })


    }


    const dataSetter = async () => {

    }


    return (
        <div>

        </div>
    )
}

export default TestingCompo