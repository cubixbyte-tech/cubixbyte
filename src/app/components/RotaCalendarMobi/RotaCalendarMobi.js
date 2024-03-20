import React, { useState, useMemo, useRef } from "react";
// import '@mobiscroll/react/dist/css/mobiscroll.min.css';
import { Eventcalendar, formatDate } from "@mobiscroll/react";
// import { Drawer } from '@material-ui/core';
import { DateRangePicker as RsuitePicker } from "rsuite";
import "rsuite/dist/rsuite.min.css";
import SVG from "react-inlinesvg";
import "./styles.css";
import { CloseOutlined, CheckOutlined } from "@ant-design/icons";
import { MdPublish,MdDelete } from "react-icons/md";
import './loader.css'
import {
  Switch as AntdSwitch,
  DatePicker,
  Drawer,
  Input,
  Spin,
  Select as AntSelect,
  Space,
  Button,
  Card,
  Divider,
  Modal,
  Alert,
  Watermark,
} from "antd";
import dayjs from "dayjs";
import { useEffect } from "react";
import { baseUrl } from "../../../services/config";
import { toast } from "react-hot-toast";
import "react-dates/lib/css/_datepicker.css";
import "react-dates/initialize";
import EditDrawer from "../EditDrawer/EditDrawer";
import {
  MuiPickersUtilsProvider,
  KeyboardTimePicker,
} from "@material-ui/pickers";
import { FiClock } from "react-icons/fi";
import { TbClockX } from "react-icons/tb";
import { AiOutlineCopy } from "react-icons/ai";
import { PiArrowsCounterClockwiseBold } from "react-icons/pi";
import DateFnsUtils from "@date-io/date-fns";
import moment from "moment";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Switch from "@material-ui/core/Switch";
import GooglePlacesAutocomplete, {
  geocodeByPlaceId,
} from "react-google-places-autocomplete";
import ConfirmModal from "../ConfirmModal/ConfirmModal";
import { Avatar } from "@material-ui/core";
import "@mobiscroll/react/dist/css/mobiscroll.min.css";
import { api_key } from "../../../services/utils";
import { PremissionChecker } from "../../../services/PremissionChecker";
import { useSelector } from "react-redux";
import Select from "react-select";
import { SendNotifaction } from "../../../services/SendNotifaction";
import { toAbsoluteUrl } from "../../../_metronic/_helpers";
import DeleteModal from "../DeleteModal/DeleteModal";
import CustomModal from "../CustomModal/CustomModal";
import DeleteShift from "./DeleteShift";
import DeleteShift2 from "../DeleteRecureModal/DeleteShift";
import UpdateRecureModal from "../UpdateRecureModal/UpdateRecureModal";
import UserProfileDrawer from "./UserProfileDrawer";
import { BsFillArrowLeftCircleFill } from "react-icons/bs";
import { Link } from "react-router-dom";
import { IoMove } from "react-icons/io5";
import { MdDeleteOutline } from "react-icons/md";
import DeleteRecureModal from "../DeleteRecureModal/DeleteRecureModal";
import { RiWifiOffLine } from "react-icons/ri";
import { Spinner } from "react-bootstrap";
import SettingModal from "../settingmodal/SettingModal";
import DeleteDraftModal from "../DeleteModal/DeleteDraftModal";
import { RiDraftFill } from "react-icons/ri";
import { MdOutlineDrafts } from "react-icons/md";
import OverlapModal from "../OverlapModal/OverlapModal";
const { Option } = AntSelect;
const { TextArea } = Input;

const { RangePicker } = DatePicker;
const { beforeToday } = RsuitePicker;

function RotaCalendarMobi({ rotaId,rota,refectchRota}) {
  // useRef to create a reference for the autoComplete component
  const autoCompleteRef = useRef();
  const scrollRef = useRef();

  // useRef to create a reference for the input component
  const inputRef = useRef();

  // location options
  const options = {
    componentRestrictions: { country: "us" },
    fields: ["address_components", "geometry", "icon", "name"],
    types: ["establishment"],
  };

  var currentDate1 = new Date();

  currentDate1.setHours(9);
  currentDate1.setMinutes(0);
  currentDate1.setSeconds(0);

  var currentDate2 = new Date();

  currentDate2.setHours(18);
  currentDate2.setMinutes(0);
  currentDate2.setSeconds(0);

  const [currentPublishDate, setCurrentPublishDate] = useState("");
  const [showTextBox, setShowTextBox] = useState(false);
  const authtoken = localStorage.getItem("userToken");
  const [selectedOption, setSelectedOption] = useState("");
  const [onLeaveToday, setOnLeaveToday] = useState(false);
  const [valueOfTitle, setValueOftitme] = useState({});
  const [confirmModal, setConfirmModal] = useState(false);
  const [confirmPublishModal, setConfirmPublishModal] = useState(false);
  const [confirmdeleteModal, setConfirmDeleteModal] = useState(false);
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [address, setAddress] = useState("");
  const [color, setColor] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [view, setView] = React.useState("month");
  const [selectedObject, setSelectedObject] = useState({});
  const [editDrawerModal, setEditDrawerModal] = useState(false);
  const [search, setSearch] = useState("");
  const [copyUpdate, setCopyUpdate] = useState(false);
  const [catchStartEvent, setCatchStartEvent] = useState("");
  const [catchEndEvent, setCatchEndEvent] = useState("");
  const [defaultColor, setDefaultColor] = useState({});
  const [date, setDate] = useState();
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [showStartDate, setShowStartDate] = useState(null);
  const [showEndDate, setShowEndDate] = useState(null);
  const [pikerModal, setPikerModal] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);
  const [defaultUser, setDefaultUser] = useState({});
  const [defaultDateRange, setDefaultDateRange] = useState(null);
  const [deleteModal, setdeleteModal] = useState(false);
  const [templateId, setTemplateId] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [repeat, setRepeat] = useState("never");
  const [custom, setCustom] = useState(false);
  const [invalid, setInvalid] = useState([]);
  const [endRepeat, setEndRepeat] = useState(false);
  const [holidaysColor, setholidaysColor] = useState([]);
  const [endRepeatDate, setEndRepeatDate] = useState("");
  const [hideShow, setHideShow] = useState(true);
  const [next7ear, setNext7Year] = useState("");
  const [ableStartDate, setAbleStartDate] = useState("");
  const [ableEndDate, setAbleEndDate] = useState("");
  const [publishShiftModal, setPublishShiftModal] = useState(false);
  const [publishShiftArray, setPublishShiftArray] = useState(false);
  const [reCureEditModal, setReCureEditModal] = useState(false);
  const [updateData, setUpdateData] = useState();
  const [reCureDeleteModal, setReCureDeleteModal] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState(false);
  const [myselectedShift, setMyselectedShift] = useState("");
  const [tagLoading, setTagLoading] = useState(true);
  const [Oflinemode, setOflineMode] = useState(false)
  const [showTimeVisible,setshowTimeVisible] = useState(false)
  const [rotaPlannerDraft,setRotaPlannerDraft]=useState(false)
  const [moveDraftModal,setMoveDraftModal]=useState(false)
  const [moveDraftModalLoading,setMoveDraftModalLoading]=useState(false)
  const [moveDraftToLiveModal,setMoveDraftToLiveModal]=useState(false)
  const [moveDraftToLiveModalLoading,setMoveDraftToLiveModalLoading]=useState(false)
  const [revertModal,setRevertModal]=useState(false)
  const [revertModalLoading,setRevertModalLoading]=useState(false)
  const [loadingRevertLive,setLoadingRevertLive]=useState(false)
  const [movingDraftLoading,setMovingDraftLoading]=useState(false)
  const [overLapShifts,setOverLapShifts]=useState([])
  const [endRepeatValue, setEndRepeatValue] = useState({
    label: "Never",
    value: "never",
  });
  const [copyDataForapi, setCopyDataForapi] = useState([]);
  // new states for delete shifts

  const [settingmodal, setSettingmodal] = useState(false);

  const [newStartDate, setNewStartDate] = useState("");
  const [newEndDate, setNewEndDate] = useState("");

  const [calView, setCalView] = React.useState({
    calendar: { labels: true },
  });
  const [locError, setlocError] = useState("");
  const changeView = (event) => {
    let calView;

    switch (event.target.value) {
      case "year":
        calView = {
          calendar: { type: "year" },
        };
        break;
      case "month":
        calView = {
          calendar: { labels: true },
        };
        break;
      case "week":
        calView = {
          schedule: { type: "week" },
        };
        break;
      case "day":
        calView = {
          schedule: { type: "day" },
        };
        break;
      case "agenda":
        calView = {
          calendar: { type: "week" },
          agenda: { type: "week" },
        };
        break;
    }

    setView(event.target.value);
    setCalView(calView);
  };
  //loading states

  const [isLoading, setIsLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [isGeoFence, setIsGeoFence] = useState(false);
  const user = useSelector((state) => state.user.user);
  // shift states
  const [title, setTitle] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [shiftDate, setShiftdate] = useState();
  // const [startTime, setstartTime] = useState(new Date(currentDate1.getTime()));
  const [startTime, setstartTime] = useState({
    label: "9:00 am",
    value: "09:00:00",
  });
  // const [endTime, setendTime] = useState(new Date(currentDate2.getTime()));
  const [endTime, setendTime] = useState({
    label: "6:00 pm",
    value: "18:00:00",
  });
  const [isfullDay, setIsFullday] = useState(false);
  const [selectedResource, setSelectedResource] = useState("");
  const [isEdit, setIsEdit] = useState();
  const [type, setType] = useState("week");
  const [theme, setTheme] = useState("light");
  const [draft, setDraft] = useState(true);
  const [selectedUsers, setselectedUsers] = useState([]);
  const [currentDate, setCurrentDate] = useState("");
  const [templates, setTemplates] = useState([]);
  const [dataPayload, setDataPayload] = useState([]);
  const [deleteShiftModal, setDeleteShiftModal] = useState(false);
  const [deleteShifts, setDeleteShifts] = useState([]);
  const [titlesArry, setTitlesArray] = useState([]);
  // api data states
  const [isCopyPressed, setIsCopyPressed] = useState(false);
  const [isUpdatePressed, setIsUpdatePressed] = useState(false);
  const [eventList, setEventList] = useState([]);
  const [profileDrawer, setProfileDrawer] = useState(false);
  const [profileUser, setProfileUser] = useState(false);
  const [usersList, setUsersList] = useState([]);
  const [usersList2, setUsersList2] = useState([]);
  const [testUser, setTestUser] = useState([]);
  const [rotaUsers, setrotaUsers] = useState([]);
  const [singlePublishLoading, setSinglePublishLoading] = useState(false);
  const [singleDeleteLoading, setSingleDeleteLoading] = useState(false);
  const [testDelete, settestDelete] = useState(false);
  const [selectedElement, setSelectedElement] = useState(null);
  const [repeatValue, setRepeatValue] = useState({
    label: "Never",
    value: "never",
  });
  const [notificationModal, setNotificationModal] = useState(false);
  const [filterdCurrentDaysShit, setFilterdCurrentDaysShit] = useState([]);
  const [copyOflineLoading, setCopyOflineLoading] = useState(false);
  const [updateOflineShift, setUpdateOflineShift] = useState([]);
  const [rotaSettingId, setRotaSettingId] = useState(null)
  const [deleteDraftModal,setdeleteDraftModal]=useState(false)
  const [draftButtonDisable,setDraftButtonDisable]=useState(false)
  const [overLapModal,setOverLapModal]=useState(false)
  const [overLapModalLoading,setOverLapModalLoading]=useState(false)
  const [validateStartDate,setValidateStartDate]=useState('')
  const [validateEndDate,setValidateEndDate]=useState('')
  const [validatingLoading,setValidatingLoading]=useState(false)
  useEffect(() => {
    getAllUsers();
    getTemplates();
    getNext7Years();
    getAllTitle();
    const [startDate, endDate] = getStartEndDateCurrentMonth(new Date());

    setValidateStartDate(startDate.toISOString().split("T")[0])
    setValidateEndDate(endDate.toISOString().split("T")[0])
  }, []);

  function getStartEndDateCurrentMonth(today) {
    let startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    let endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  
    startOfMonth.setDate(startOfMonth.getDate() + 1);
  
    endOfMonth.setDate(endOfMonth.getDate() + 1);
  
    return [startOfMonth, endOfMonth];
  }
  

  useEffect(() => {
    if(rota.id !=undefined){
     
      getRotaCalendar();
    }
  }, [rota.id])
  
  
  function randstr(prefix) {
    return Math.random()
      .toString(36)
      .replace("0.", prefix || "");
  }
  const onMenuOpen = () => {
    setTimeout(() => {
      const selectedEl = document.getElementsByClassName(
        "MyDropdown__option--is-selected"
      )[0];
      if (selectedEl) {
        setSelectedElement(selectedEl);
      }
    }, 15);
  };

  useEffect(() => {
    if (selectedElement) {
      selectedElement.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "start",
      });
    }
  }, [selectedElement]);

  const getAllTitle = () => {
    // setloading(true);
    fetch(`${baseUrl}/mgmt/rotas/${rotaId}/rota-settings`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())

      .then((data) => {
        let arr = [{ label: "Other", value: "Other" }];
        // setloading(false);
        data.payload.map((item) => {
          arr.push({
            ...item,
            label: item.title,
            value: item.title
          });
        });
        setTitlesArray(arr);
      })

      .catch((err) => {
        // setloading(false);
        console.log(err);
      });
  };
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
        setUsersList2(data.payload);
        data.payload.forEach((item, index) => {
          tempArray.push({
            label: item.username,
            value: item.id,
          });
        });
        setrotaUsers(tempArray);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const getTemplates = () => {
    fetch(`${baseUrl}/mgmt/rota-shift-templates`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())

      .then((data) => {
        data.payload.forEach((item) => {
          item.users.forEach((user) => {
            user["color"] = Math.floor(Math.random() * 16777215).toString(16);
          });
        });

        setTemplates(data.payload);
      })
      .catch((err) => {
        console.log(err);
      });
  };


  const convertTo12Hours = time => {
    console.log("time aya?", time)
    let result;
    const date = new Date(`2024-01-01T${time}`);

    const formattedTime = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      hour12: true
    }).format(date);
    result = formattedTime
    return result
  }


  const handleTiming = (selected) => {
    setValueOftitme(selected);
    console.log(selected,"ya hy issue")
    setSelectedOption(selected.value);
    if (selected.value == "Other") {
      setShowTextBox(true);
       setRotaSettingId(null)


       setEndRepeat(false);
       setSelectedTemplate("");
       setRepeat("never");
       setRepeatValue({ label: "Never", value: "never" });
       setEndRepeatValue({ label: "Never", value: "never" });
       setEndRepeatDate("");

    } else {
      setIsFullday(selected.full_day);
      setShowTextBox(false);
      setRotaSettingId(selected.id)
      setstartTime({
        value: selected.start_time,
        label: removeSeconds(selected.start_time)
      })
      if(selected.end_time){
        setendTime({
          label:removeSeconds(selected.end_time),
          value: selected.end_time
        })
      }else{
        setendTime({
          label: "6:00 pm",
          value: "18:00:00",
        })
      }
      setEndRepeatValue({ label: "Never", value: "never" });
      setEndRepeatDate("");
const filterRepeats=repeatoptions.find((item)=>item.value==selected.repeat)
      setRepeatValue(filterRepeats)
      setRepeat(selected.repeat);
      if (selected.repeat == "never") {
        setEndRepeat(false);
      }
     

    }
  };

  console.log(usersList);

  // const getColor = () => {
  //   let color = "";

  //   color = Math.floor(Math.random() * 16777215).toString(16);
  //   return color;
  // };

  const nameOfdurationChange = (name) => {
    let convertedString = name
      .toLowerCase()
      .replace("_", " ")
      .replace(/\b\w/g, function (char) {
        return char.toUpperCase();
      });
    return convertedString;
  };
  const getRotaCalendar = (start_date, end_date) => {
    console.log(start_date,"hehe heh hehe .....")
    console.log(end_date,"hehe heh hehe .....")
    if(start_date !=undefined){
      setValidatingLoading(true)
    }
    return new Promise((resolve, reject) => {
    setTagLoading(true);
    setLoadingRevertLive(true)
    // setIsLoading(true);
    const isDraft=rota?.is_draft
    console.log(rota,"lets go with it")
    setRotaPlannerDraft(isDraft)
    const url=`mgmt/rotas/${rotaId}/start-date/${start_date==undefined ? validateStartDate : start_date}/end-date/${end_date==undefined ? validateEndDate : end_date}/web-calendar`
    const urlDraft=`mgmt/rotas/${rotaId}/draft-shifts/start-date/${start_date==undefined ? validateStartDate : start_date}/end-date/${end_date==undefined ? validateEndDate : end_date}/web-calendar`
    fetch(
      `${baseUrl}/${isDraft ? urlDraft : url}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${authtoken}`,
        },
      }
    )
      .then((res) => res.json())
      .then((data) => {
        setEventList([]);
        console.log("api list", data.payload);
        setDataPayload(data.payload);
        let newUsers = data.payload.users;

        console.log("isItIs", data.payload);
        data.payload.users.map((userone, userIndex) => {
          userone["work"] = {
            friday: 1,
            monday: 1,
            total_weekly_working_hours: "6",
            tuesday: 1,
            wednesday: 0,
            tuesday: 1,
            saturday: 0,
            sunday: 0,
          };
          userone["color"] = Math.floor(Math.random() * 16777215).toString(16);
          userone["name"] = `${userone.first_name} ${userone.last_name}`;
          newUsers[userIndex] = userone;
        });
        console.log("newUsers", newUsers);
        setUsersList(newUsers);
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

        console.log(data.payload, "sfaf data");
        let newShifts = data.payload.shifts;
        let holidays2 = [];
        data.payload.users.map((item) => {
          item.leave_applications.map((subs) => {
            if (subs.status == "APPROVED") {
              subs.leaves.map((lev) => {
                if (lev.working_day == "1") {
                  holidays2.push({
                    // start: `${lev.day}T00:00`,
                    // end: `${lev.day}T00:00`,
                    title: (
                      <div className="text-center mainColerdDiv">
                        <p style={{ fontSize: "20px" }}>{subs?.type?.name}</p>
                        <h6>{subs?.type?.type}</h6>
                        <h4>{`${subs?.type?.paid == "1" ? "Paid" : "Unpaid"
                          }`}</h4>
                        <i>{nameOfdurationChange(lev?.duration)}</i>
                      </div>
                    ),
                    resource: item.id,
                    date: `${lev.day}T00:00`,
                    background: "white",
                    cssClass:
                      lev?.duration == "FIRST_HALF"
                        ? "akiiaa firstHalfStyling"
                        : lev?.duration == "SECOND_HALF"
                          ? "akiiaa secondHalfStyling"
                          : "akiiaa",
                    background: lev?.duration == "FULL_DAY" ? "#fde4c880" : "",
                  });
                }
              });
            }
          });
        });
        // setholidaysColor(holidays2)
        console.log(holidays2, "this is yabbal");

        let newArr = [];
        data.payload.users.map((item) => {
          if (item.work_pattern.monday == 1 || item.work_pattern.tuesday == 1) {
            newArr.push({
              recurring: {
                repeat: "weekly",
                weekDays: renderrecoue(item),
              },
              // title:"chutti",
              cssClass: "hadhybhai",
              resource: item.id,
            });
          }
        });
        // let holidays = []
        data.payload.shifts.map((userone, userIndex) => {
          // holidays.push({
          //   date: `${userone.date}T00:00`,
          //   background: 'white',
          //   resource: userone.user_id,
          //   cssClass: 'hadhybhai',
          //   recurring: {
          //     repeat: 'weekly',
          //     weekDays: 'MO,TU,WE,TH,FR'
          // },
          // })
          userone["resource"] = parseInt(userone.user_id);
          userone["holiday"] = userone.user_on_leave;
          userone["hide"] = userone.hide_time;
          userone["start"] = `${userone.date}T${userone.start_time ? userone.start_time : "00:00:00"
            }`;
          userone["end"] = `${userone.date}T${userone.end_time ? userone.end_time : "00:00:00"
            }`;
          userone["isFullDay"] =
            userone.full_day == "1" ? Boolean(true) : Boolean(false);
          userone["isRe"] =
            userone.recurring == "1" ? Boolean(true) : Boolean(false);
          userone["hideTime"] =
            userone.hide_time == "1" ? Boolean(true) : Boolean(false);
          userone["isGeoFense"] =
            userone.geo_fence == "1" ? Boolean(true) : Boolean(false);
          // userone['color'] = `#${getColor()}`

          // userone['timeShow'] = `${userone.title}`
          userone["allDay"] =
            userone.full_day == "1" ? Boolean(true) : Boolean(false);
          userone["draft"] = userone.draft;
          userone["sposedId"] = randstr(Math.floor(Math.random() * 100));
          userone["offline"] = userone.offline == "1" ? Boolean(true) : Boolean(false);
          userone["is_overlapped"] = userone.is_overlapped == "1" ? Boolean(true) : Boolean(false);
          userone["parentId"] ='';

          newShifts[userIndex] = userone;
          delete userone.recurring;
        });
        // setInvalid(newArr)
        setholidaysColor(newArr.concat(holidays2));

        console.log("invalid array", holidays2.concat(newArr));

        console.log("ye shifts hain", newShifts);
        console.log("ye users hain", newUsers);
        setTestUser(newUsers);
        setEventList(newShifts);

        const checkingDisable=newShifts.filter((item)=>item.offline)
        const overLap=newShifts.filter((item)=>item.is_overlapped)
        setOverLapShifts(overLap)
        console.log(checkingDisable,"dgsajdhsgadhjsafgsajf")
        if(checkingDisable.length==0){
          setDraftButtonDisable(true)
        }else{
          setDraftButtonDisable(false)
        }
        setIsLoading(false);
        setCopyOflineLoading(false);
        setMoveDraftModalLoading(false)
        setMoveDraftModal(false)
        setMoveDraftToLiveModalLoading(false)
        setMoveDraftToLiveModal(false)
        setRevertModalLoading(false)
        setRevertModal(false)
        setOflineMode(false)
        setValidatingLoading(false)
        setUpdateOflineShift([]);
        setCopyDataForapi([]);
        whyNotWorking();
        setTagLoading(false);
    setLoadingRevertLive(false)
    resolve(true); 
      })
      .catch((err) => {
        console.log(err);
        setIsLoading(false);
        reject(err);
      });
    });
  };

  const renderrecoue = (item) => {
    console.log("", item);

    let str = "MO";
    // const daysOfWeek = [
    //   "MONDAY",
    //   "TUESDAY",
    //   "WEDNESDAY",
    //   "THURSDAY",
    //   "FRIDAY",
    //   "SATURDAY",
    //   "SUNDAY",
    // ];
    const daysOfWeek = [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
      "sunday",
    ];
    const weekdaysWithOneValue = daysOfWeek.filter(
      (weekday) => item.work_pattern[weekday] == 1
    );

    console.log("weekdaysWithOneValue", weekdaysWithOneValue);

    const firstTwoLettersOfWeek = weekdaysWithOneValue.map((day) =>
      day.substring(0, 2)
    );
    console.log("weekdaysWithOneValue", weekdaysWithOneValue);

    const formattedString = firstTwoLettersOfWeek.slice(0, 7).join(",");
    console.log("formattedString ", formattedString);
    str = formattedString;

    console.log(str, "weekdaysstr");
    return str;
  };
  const whyNotWorking = () => {
    // const worldText = document.getElementsByClassName('mbsc-schedule-color-text');
    // const styledText = worldText.replace('Unpaid', '<span style="color: blue; font-weight: bold;">Unpaid</span>');
    // document.getElementsByClassName('mbsc-schedule-color-text').innerHTML = styledText;
    // console.log(worldText,'had hy bhai')
  };
  const onEventCreateFailed = React.useCallback(() => { });



  const colorOptions = [
    { value: "#FF0000", label: "Red" },
    { value: "#00FF00", label: "Green" },
    { value: "#0000FF", label: "Blue" },
    { value: "#FF69B4", label: "HotPink" },
    { value: "#FFA07A", label: "LightSalmon" },
    { value: "#BDB76B", label: "DarkKhaki" },
    { value: "#663399", label: "RebeccaPurple" },
    { value: "#32CD32", label: "LimeGreen" },
    { value: "#6B8E23", label: "OliveDrab" },
    { value: "#48D1CC", label: "MediumTurquoise" },
    { value: "#5F9EA0", label: "CadetBlue" },
  ];
  const repeatoptions = [
    { label: "Never", value: "never" },
    { label: "Every Day", value: "everyday" },
    { label: "Every Week", value: "weekly" },
    { label: "Every 2 Weeks", value: "every_two_week" },
    { label: "Every 3 Weeks", value: "every_three_week" },
    { label: "Every Month", value: "monthly" },
    { label: "Every Year", value: "yearly" },
    // { label: "Custom", value: "custom" },
  ];
  const timing = [
    { label: "Morning", value: "Morning" },
    { label: "Evening", value: "Evening" },
    { label: "Other", value: "Other" },
    // { label: "Custom", value: "custom" },
  ];

  const onEventClick =async (event) => {
      // const event = args.event;
      console.log(event, "this is event");

      if (event?.completed == "1") {
        toast("Shif is completed you cannot edit it", {
          icon: "👏",
          style: {
            borderRadius: "10px",
            background: event.color == null ? "black" : event.color,
            color: "#fff",
          },
        });
      } else {
        setSelectedId(event.id);
        setSelectedObject(event);
        console.log(usersList, "myuser");
        const resultant = colorOptions.find(
          (item) => item.value == event.color
        );
        //  const resultant2= rotaUsers.find((item)=>item.value==event.user_id)
        console.log(resultant, "this is working");
        setDefaultColor(resultant);
        //  setDefaultUser(resultant2)
        // setShiftdate(event.date)
        // setstartTime(event.start)
        // setendTime(event.end)
        // setTitle(event.title)
        console.log(rota, "lets go with it");
          setEditDrawerModal(true);
      }
    }

  function isDateBeforeToday(targetDate) {
    const currentDate = new Date(); // Create a Date object for the current date

    // Set the time portion of currentDate to midnight (00:00:00)
    currentDate.setHours(0, 0, 0, 0);

    // Set the time portion of the targetDate to midnight (00:00:00)
    targetDate.setHours(0, 0, 0, 0);

    // Compare the targetDate with the currentDate
    return targetDate < currentDate;
  }

  const newFunc = (users, reg, date) => {
    let resultUser = users.find((item) => item.id == reg);
    console.log(resultUser, "chichi");
    const dayOfWeek = date.getDay();
    console.log(dayOfWeek, "chichi");
    const daysOfWeek = [
      "sunday",
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
    ];
    const currentDay = daysOfWeek[dayOfWeek];
    return resultUser.work_pattern[currentDay] == 1;
  };
  
  const onClickCell =(args, res) => {
    if (!newFunc(res, args.resource, new Date(args.date))) {
      toast.error("User does not have work pattren on this date");
      return;
    } else if (isDateBeforeToday(new Date(args.date))) {
      console.log(new Date(args.date));
      toast.error("You Cannot Create Past Days Shift");
      return;
    } else {
      setStartDate(new Date(args.date));
      setEndDate(new Date(args.date));
      checkIfUseronLeave(args);
      setIsEdit(false);
      console.log(args.resource);
      setSelectedResource(args.resource);
      let dd = new Date(args.date);
      let fd = new Intl.DateTimeFormat("en-us", {
        dateStyle: "full",
      });
      setCurrentDate(fd.format(dd));
      setShiftdate(args.date);
      let newD = `${new Date(args.date).getFullYear()}-${new Date(
        args.date
      ).getMonth() + 1}-${new Date(args.date).getDate()}`;
      console.log(dayjs(args.date, "YYYY:MM:DD"));

      fetch(`${baseUrl}/mgmt/rotas/${rotaId}/assigned-users`, {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${authtoken}`,
        },
      })
        .then((res) => res.json())

        .then(async (data) => {
          console.log(data.payload);
          let tempArray = [];
          data.payload.forEach((item, index) => {
            tempArray.push({
              label: item.first_name,
              value: item.id,
            });
          });
          console.log("getAllUsers", tempArray);

          if (tempArray) {
            let filterd = tempArray.filter(
              (user) => user.value == args.resource
            );
            let filterd2 = filterd.map((user) => user.value);
            if (PremissionChecker(user, "rota_shift.create")) {
              console.log("filter thek ho rha?", filterd2);
              setselectedUsers(filterd2);
              setDefaultColor(null);
              setColor("");
              setDraft(true);
              setHideShow(true);
                setIsDrawerOpen(true);
            } else {
              toast.error("Do not have permission to create rota shift.");
            }
          }
          // setrotaUsers(tempArray)

          // setUsersList2(data.payload)
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }

  const checkIfUseronLeave = (event) => {
    let newDate = moment(event.date).format("YYYY-MM-DD");
    fetch(
      `${baseUrl}/mgmt/asset/users/${event.resource}/on-leave/date/${newDate}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${authtoken}`,
        },
      }
    )
      .then((res) => res.json())
      .then((data) => {
        setOnLeaveToday(data?.payload?.has_leave);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const onChangeDate = (date, dateString) => {
    console.log(date);
    setShiftdate(dateString);
  };

  const onChangeStartTime = (time) => {
    setstartTime(time);
  };

  const onChangeEndTime = (time) => {
    console.log(time);
    setendTime(time);
  };

  const CheckerEvent = (isDraft) => {
    setlocError("");
    if (onLeaveToday) {
      setConfirmModal(true);
    } else {
      console.log("tum chl rhy ho?");
      setConfirmModal(false);
      if (selectedUsers.length < 0) {
        toast.error("Please select Users");
      } else {
        saveEvent(isDraft);
      }
    }
  };


  function formatDateEndRepeat(dateString) {
     var date = new Date(dateString);

     var year = date.getFullYear();
     var month = ('0' + (date.getMonth() + 1)).slice(-2); 
     var day = ('0' + date.getDate()).slice(-2);
     
     var formattedDate = year + '-' + month + '-' + day;
     return  formattedDate;
}
  function formatDateEndRepeat2(dateString) {
     var date = new Date(dateString);

     var year = date.getFullYear();
     var month = ('0' + (date.getMonth() + 1)).slice(-2); 
     var day = ('0' + date.getDate()).slice(-2);
     
     var formattedDate =month + '-' + day + '-' + year
     return  formattedDate;
}

  const saveEvent = (isDraft) => {
    setConfirmModal(false);
    let users_idss = selectedUsers.map((item) => item.value);
    let formatedDate = moment(shiftDate).format("YYYY-MM-DD");

    let formatStartDate = moment(startDate).format("YYYY-MM-DD");
    let formatEndDate = moment(endDate).format("YYYY-MM-DD");
    let formatedStartTime = moment(startTime).format("HH:mm:ss");
    let formatedEndTime = moment(endTime).format("HH:mm:ss");

    if (formatStartDate == "Invalid date" || formatEndDate == "Invalid date") {
      return toast.error("Please Select Data Range");
    }
    if (isGeoFence == 1) {
      if (latitude == null || latitude == null) {
        return toast.error("Please Select Location");
      }
    }
    setAddLoading(true);

    const data = {
      // user_id: selectedResource,
      title: selectedOption == "Other" ? title : selectedOption,
      // date: formatedDate,
      start_date: formatStartDate || "",
      end_date: formatEndDate || "",
      full_day: 0,
      start_time: startTime.value,
      end_time: !isfullDay && endTime?.value,
      color: color,
      geo_fence: isGeoFence ? 1 : 0,
      latitude: isGeoFence ? latitude : null,
      longitude: isGeoFence ? longitude : null,
      address: isGeoFence ? address : null,
      draft: draft ? 1 : 0,
      user_ids: selectedUsers,
      repeat: repeat,
      repeat_end_date:
        repeat == "never" ? "" : endRepeat ? formatDateEndRepeat(endRepeatDate) : next7ear,
      hide_time:  0,
      offline: false,
      rota_setting_id: rotaSettingId

    };

    let s = `${new Date(startTime).getHours()}:${new Date(
      startTime
    ).getMinutes()}:${new Date(startTime).getSeconds()}`;
    let e = `${new Date(endTime).getHours()}:${new Date(
      endTime
    ).getMinutes()}:${new Date(endTime).getSeconds()}`;

    const data2 = {
      // user_id: selectedResource,
      title: selectedOption == "Other" ? title : selectedOption,
      // date: formatedDate,
      start_date: formatStartDate || "",
      end_date: formatEndDate || "",
      full_day: 1,
      color: color,
      geo_fence: isGeoFence ? 1 : 0,
      latitude: isGeoFence ? latitude : null,
      longitude: isGeoFence ? longitude : null,
      address: isGeoFence ? address : null,
      draft: draft ? 1 : 0,
      start_time: startTime.value,
      user_ids: selectedUsers,
      repeat: repeat,
      repeat_end_date:
        repeat == "never" ? "" : endRepeat ? formatDateEndRepeat(endRepeatDate)  : next7ear,
      hide_time: 0,
      offline: false,
      rota_setting_id: rotaSettingId



      // end_time: !isfullDay && endTime
    };

    console.log(data);
    console.log(data2);

    let url = `${baseUrl}/mgmt/rotas/${rotaId}/rota-shifts`;
    let draftUrl = `${baseUrl}/mgmt/rotas/${rotaId}/draft-rota-shifts`;

    fetch(isDraft ? draftUrl : url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authtoken}`,
      },
      body: isfullDay ? JSON.stringify(data2) : JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.metadata.success) {
          toast.success(data.metadata.message);
          setAddLoading(false);
          getRotaCalendar();
          setIsDrawerOpen(false);
          setShiftdate("");
          setIsFullday(false);
          setstartTime({ label: "9:00 am", value: "09:00:00" });
          setendTime({ label: "6:00 pm", value: "18:00:00" });
          setTitle("");
          setShowEndDate("");
          setSelectedOption("");
          setShowStartDate("");
          setEndRepeat(false);
          setEndDate(null);
          setSelectedTemplate("");
          setRepeat("never");
          setStartDate(null);
          setDefaultColor(null);
          setDraft(false);
          setConfirmModal(false);
          setValueOftitme({});
          setRepeatValue({ label: "Never", value: "never" });
          setShowTextBox(false);
          setRotaSettingId(null)
          setselectedUsers([]);
          if (!draft) {
            selectedUsers.map((id) => {
              const extraData = {
                type: "create_shift",
                userId: id,
              };
              if(rota?.is_draft==false){
              SendNotifaction(
                title,
                isfullDay
                  ? `Your shift is created at ${formatedDate} and Shift start time is ${startTime.value}`
                  : `Your shift is created at ${formatedDate} and Shift start time is ${startTime.value}  and ended at ${endTime.value} `,
                id,
                "",
                extraData
              );
              }
            });
          }
        } else if (!data.metadata.success) {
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
          setEndRepeatDate("");
          setAddLoading(false);
        } else {
          setEndRepeatDate("");
          toast.error(`Something went wrong`);
          setAddLoading(false);
        }
      })
      .catch((err) => {
        console.log(err);
        setAddLoading(false);
      });
  };

  function calculateHours(startTime, endTime) {
    // Parse the time strings into Date objects
    const start = new Date(`2000-01-01T${startTime}`);
    const end = new Date(`2000-01-01T${endTime}`);

    // Calculate the difference in milliseconds
    let timeDifference = end - start;

    // If start time is greater than end time, add 24 hours to the difference
    if (start > end) {
      timeDifference += 24 * 60 * 60 * 1000; // 24 hours in milliseconds
    }

    // Convert the time difference to hours and minutes
    const hours = Math.floor(timeDifference / (1000 * 60 * 60));
    const minutes = Math.floor(
      (timeDifference % (1000 * 60 * 60)) / (1000 * 60)
    );

    // Format the result as 'HH:mm'
    const formattedResult = `${String(hours).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")}`;

    return formattedResult;
  }

  const saveTemplate = () => {
    setConfirmModal(false);
    setAddLoading(true);

    let formatStartDate = moment(startDate).format("YYYY-MM-DD");
    let formatEndDate = moment(endDate).format("YYYY-MM-DD");
    let formatedStartTime = moment(startTime).format("HH:mm:ss");
    let formatedEndTime = moment(endTime).format("HH:mm:ss");

    const data = {
      title: selectedOption == "Other" ? title : selectedOption,
      start_date: formatStartDate || "",
      end_date: formatEndDate || "",
      full_day: 0,
      start_time: startTime.value,
      end_time: !isfullDay && endTime.value,
      color: color,
      geo_fence: isGeoFence ? 1 : 0,
      latitude: isGeoFence ? latitude : null,
      longitude: isGeoFence ? longitude : null,
      address: isGeoFence ? address : null,
      draft: draft ? 1 : 0,
      user_ids: selectedUsers,
      hide_time: hideShow == true ? 1 : 0,
      repeat: repeat,
      repeat_end_date:
        repeat == "never" ? "" : endRepeat ? formatDateEndRepeat(endRepeatDate) : next7ear,
    };

    let s = `${new Date(startTime).getHours()}:${new Date(
      startTime
    ).getMinutes()}:${new Date(startTime).getSeconds()}`;
    let e = `${new Date(endTime).getHours()}:${new Date(
      endTime
    ).getMinutes()}:${new Date(endTime).getSeconds()}`;

    const data2 = {
      title: selectedOption == "Other" ? title : selectedOption,
      start_date: formatStartDate || "",
      end_date: formatEndDate || "",
      full_day: 1,
      color: color,
      geo_fence: isGeoFence ? 1 : 0,
      latitude: isGeoFence ? latitude : null,
      longitude: isGeoFence ? longitude : null,
      address: isGeoFence ? address : null,
      draft: draft ? 1 : 0,
      start_time: startTime.value,
      user_ids: selectedUsers,
      hide_time: hideShow == true ? 1 : 0,
      repeat: repeat,
      repeat_end_date:
      repeat == "never" ? "" : endRepeat ? formatDateEndRepeat(endRepeatDate) : next7ear,
    };

    console.log(data);
    console.log(data2);

    let url = `${baseUrl}/mgmt/rota-shift-templates`;

    console.log(url);
    fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authtoken}`,
      },
      body: isfullDay ? JSON.stringify(data2) : JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.metadata.success) {
          toast.success(data.metadata.message);
          setAddLoading(false);
          getTemplates();
          setIsDrawerOpen(false);
          setShiftdate("");
          setIsFullday(false);
          setstartTime({ label: "9:00 am", value: "09:00:00" });
          setendTime({ label: "6:00 pm", value: "18:00:00" });
          setTitle("");
          setSelectedTemplate("");
          setConfirmModal(false);
          setEndRepeat(false);
          setShowEndDate("");
          setShowStartDate("");
          setEndDate(null);
          setStartDate(null);
          setValueOftitme({});
          setDefaultColor(null);
          setDraft(false);
          setRepeatValue({ label: "Never", value: "never" });
          setSelectedOption("");
          setRepeat("never");
          setShowTextBox(false);
          setRotaSettingId(null)
          setselectedUsers([]);
          // getTemplates();
        } else if (!data.metadata.success) {
          Object.values(data.metadata.message).map((msg) => {
            toast.error(msg);
            setEndRepeatDate("");
            setAddLoading(false);
          });
        } else {
          toast.error(`Something went wrong`);
          setEndRepeatDate("");
          setAddLoading(false);
        }
      })
      .catch((err) => {
        console.log(err);
        setEndRepeatDate("");
        setAddLoading(false);
      });
  };

  const dateFormat = "YYYY-MM-DD";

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

  console.log("address", address);

  const handleSelect = (result) => {
    console.log(result.value.place_id);
    geocodeByPlaceId(result.value.place_id)
      .then((results) => {
        const { lat, lng } = results[0].geometry.location;

        console.log(results);
        setAddress(results[0].formatted_address);
        setLatitude(lat());
        setLongitude(lng());
        console.log(`Latitude: ${lat()}, Longitude: ${lng()}`);
      })
      .catch((error) => {
        console.log("Error", error);
      });
  };

  const renderCurrentLocationSuggestion = () => {
    return (
      <div
        className="autocomplete-item"
        onClick={() =>
          navigator.geolocation.getCurrentPosition(
            (position) => {
              const { latitude, longitude } = position.coords;
              console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);
            },
            (error) => console.log("Error", error)
          )
        }
      >
        <span className="autocomplete-icon">&#9679;</span>
        <span className="autocomplete-text">Use current location</span>
      </div>
    );
  };
  const getNext7Years = () => {
    var currentDate = new Date();
    var year = currentDate.getFullYear();
    var month = currentDate.getMonth() + 1;
    var day = currentDate.getDate();
    var todayDateString =
      year +
      7 +
      "-" +
      (month < 10 ? "0" : "") +
      month +
      "-" +
      (day < 10 ? "0" : "") +
      day;
    setNext7Year(todayDateString);
    console.log(todayDateString);
  };
  const disabledDate = (current) => {
    // Can not select days before today and today
    return current && current < dayjs().startOf("day");
  };
  const getHourseToString = () => {
    const sTime = moment(startTime);
    const eTime = moment(endTime);

    const duration = moment.duration(eTime.diff(sTime));
    const formattedDuration = moment
      .utc(duration.asMilliseconds())
      .format("HH:mm [hours]");
    return formattedDuration;
  };
  const formetTime = (date) => {
    let d = new Date(date);

    var curr_moth = ("0" + (d.getMonth() + 1)).slice(-2);
    var curr_date = ("0" + d.getDate()).slice(-2);
    let newdate = `${d.getFullYear()}-${curr_moth}-${curr_date}`;
    return newdate;
  };

  // const handleDrage = (some) => {
  //   console.log(some, "over");
  //   let userId = [];
  //   userId.push(some.resource);
  //   const data = {
  //     // user_id: some.resource,
  //     title: some.title,
  //     // date: formetTime(some.end),
  //     start_date: formetTime(some.end),
  //     end_date: formetTime(some.end),
  //     full_day: some.full_day,
  //     start_time: some.start_time != null ? some.start_time : "00:00:00",
  //     end_time: some.end_time != null ? some.end_time : "00:00:00",
  //     color: some.color != null ? some.color : "",
  //     geo_fence: some.geo_fence,
  //     latitude: some.latitude != null ? some.latitude : "",
  //     longitude: some.longitude != null ? some.longitude : "",
  //     address: some.address != null ? some.address : "",
  //     draft: some.draft,
  //     hide_time: some.hide,
  //     ///onlyforAddd
  //     user_ids: userId,
  //     repeat: repeat,
  //     offline: true

  //   };
  //   const data2 = {
  //     // user_id: some.resource,
  //     title: some.title,
  //     // date: formetTime(some.end),
  //     start_date: formetTime(some.end),
  //     end_date: formetTime(some.end),
  //     full_day: some.full_day,
  //     start_time: some.start_time != null ? some.start_time : "00:00:00",
  //     // end_time: some.end_time !=null?some.end_time:"00:00:00" ,
  //     color: some.color != null ? some.color : "",
  //     geo_fence: some.geo_fence,
  //     latitude: some.latitude != null ? some.latitude : "",
  //     longitude: some.longitude != null ? some.longitude : "",
  //     address: some.address != null ? some.address : "",
  //     draft: some.draft,
  //     ///onlyforAddd
  //     user_ids: userId,
  //     hide_time: some.hide,
  //     repeat: repeat,
  //     offline: true

  //   };

  //   ///addd
  //   let url = `${baseUrl}/mgmt/rotas/${rotaId}/rota-shifts`;
  //   fetch(url, {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json",
  //       Authorization: `Bearer ${authtoken}`,
  //     },
  //     body: some.full_day == 1 ? JSON.stringify(data2) : JSON.stringify(data),
  //   })
  //     .then((res) => res.json())
  //     .then((data) => {
  //       getRotaCalendar();
  //       if (data.metadata.success) {
  //         toast.success(data.metadata.message);
  //         setAddLoading(false);
  //         setIsDrawerOpen(false);
  //         setShiftdate("");
  //         setEndRepeat(false);
  //         setIsFullday(false);
  //         setstartTime({ label: '9:00 am', value: '09:00:00' });
  //         setendTime({ label: '6:00 pm', value: '18:00:00' });
  //         setTitle("");
  //         setConfirmModal(false);
  //       } else if (!data.metadata.success) {
  //         if (toString.call(data.metadata.message) == "[object Object]") {
  //           const errorMessageArray = Object.values(
  //             data.metadata.message
  //           ).flatMap((messages) => messages);
  //           errorMessageArray.forEach((message) => toast.error(message));
  //         } else if (toString.call(data.metadata.message) == "[object Array]") {
  //           Object.values(data.metadata.message).map((msg) => {
  //             toast.error(msg);
  //           });
  //         } else {
  //           toast.error(data.metadata.message);
  //         }
  //         setAddLoading(false);
  //       } else {
  //         toast.error(`Something went wrong`);
  //         setAddLoading(false);
  //       }
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //       setAddLoading(false);
  //     });
  // };

  function generateRandomId() {
    return Math.random().toString(36).substr(2, 9); // Generates a random alphanumeric string
  }
  
    const handleDrage = async (some) => {
      const isAllowCpy=await checkValidation(some,0)
    if(isAllowCpy){
      var randomId = generateRandomId();
        setCopyDataForapi((prev) => [
    ...prev,
    { shift_id:some.parentId =='' ?  some.parentId =='' ?  some.id : some.parentId : some.parentId, date: formetTime(some.end), user_id: some.resource,sposedId:randomId },
  ]);
     

 
      let secondObject = { ...some };
      console.log(secondObject.end,"ya hy end Date")
      secondObject["date"] = formetTime(secondObject.end);
      // secondObject["start"] = `${formetTime(secondObject.end)}T${
      //   secondObject.start_time ? secondObject.start_time : "00:00:00"
      // }`;
      // secondObject["end"] = `${formetTime(secondObject.end)}T${
      //   secondObject.end_time ? secondObject.end_time : "00:00:00"
      // }`;
      secondObject["start"] = new Date (`${formetTime(secondObject.end)}T${
        secondObject.start_time ? secondObject.start_time : "00:00:00"
      }`);
      secondObject["end"] =new Date(`${formetTime(secondObject.end)}T${
        secondObject.end_time ? secondObject.end_time : "00:00:00"
      }`);
      secondObject["resource"] = some.resource;
      secondObject["user_id"] = some.resource;
      secondObject["isICopyed"] = true;
      secondObject["isRe"] = false;
      secondObject["sposedId"] = randomId;
      secondObject["id"] = randomId;
      secondObject["is_overlapped"] = false;
      secondObject["parentId"] = some.parentId =='' ?  some.parentId =='' ?  some.id : some.parentId : some.parentId;
      setEventList((prev) => [...prev, secondObject]);

      setEventList((prev) => {
        const index = prev.findIndex((item) => item.sposedId === some.sposedId);
          const updatedArray = [...prev];
          some["start"] = `${formetTime(some.date)}T${
            some.start_time ? some.start_time : "00:00:00"
          }`;
          some["end"] = `${formetTime(some.date)}T${
            some.end_time ? some.end_time : "00:00:00"
          }`;
          some["resource"] = some.user_id;
          updatedArray[index] = {
          ...some,
          };
          return updatedArray;

      });



      setDraftButtonDisable(false)
      setOflineMode(true)
  }else{
        setEventList((prev) => {
        const index = prev.findIndex((item) => item.sposedId === some.sposedId);
          const updatedArray = [...prev];
          some["start"] = `${formetTime(some.date)}T${
            some.start_time ? some.start_time : "00:00:00"
          }`;
          some["end"] = `${formetTime(some.date)}T${
            some.end_time ? some.end_time : "00:00:00"
          }`;
          some["resource"] = some.user_id;
          updatedArray[index] = {
          ...some,
          };
          return updatedArray;

      });
  }
      // const removeIt=  eventList.filter((item)=>(
      //   item.id !== some.parentId =='' ?  some.id : some.parentId
      // ))
      // let newObj=some
      // let newObj2=some
      // console.log(newObj,"had he hogai1111111")
      // console.log(newObj2,"had he hogai2222222")
      //  newObj['date']= formetTime(newObj.end)
      //   newObj["resource"] = parseInt(newObj.user_id);
      //   newObj["holiday"] = newObj.user_on_leave;
      //   newObj["hide"] = newObj.hide_time;
      //   newObj["start"] = `${formetTime(newObj.end)}T${newObj.start_time ? newObj.start_time : "00:00:00"
      //     }`;
      //   newObj["end"] = `${formetTime(newObj.end)}T${newObj.end_time ? newObj.end_time : "00:00:00"
      //     }`;
      //     console.log(newObj,"had he hogai1111111")
      // removeIt.push(newObj)

      // newObj2['date']= formetTime(newObj2.date)
      // newObj2["resource"] = parseInt(newObj2.user_id);
      // newObj2["holiday"] = newObj2.user_on_leave;
      // newObj2["hide"] = newObj2.hide_time;
      // newObj2["start"] = `${formetTime(newObj2.date)}T${newObj2.start_time ? newObj2.start_time : "00:00:00"
      //   }`;
      // newObj2["end"] = `${formetTime(newObj2.date)}T${newObj2.end_time ? newObj2.end_time : "00:00:00"
      //   }`;
      //   console.log(newObj2,"had he hogai2222222")
      // removeIt.push(newObj2)

      // console.log(removeIt,"had he hogai")
      // some['date']= formetTime(some.date)
      // some["resource"] = parseInt(some.user_id);
      // some["holiday"] = some.user_on_leave;
      // some["hide"] = some.hide_time;
      // some["start"] = `${formetTime(some.date)}T${some.start_time ? some.start_time : "00:00:00"
      //   }`;
      // some["end"] = `${formetTime(some.date)}T${some.end_time ? some.end_time : "00:00:00"
      //   }`;
      // setEventList(prev => [...prev, some])
    };

  const handleMove = async (future) => {
    // setUpdateOflineShift(prev => [...prev, {shift_id:future.id,date:formetTime(future.end),user_id:future.resource,future_shifts_edit:future}])
  //  console.log(updateData,"this is")
      const isAllow=await checkValidation(updateData,1)
     if(isAllow){
      // if(rota?.is_draft == false){
      //   setEventList((prev) => {
      //     const index = prev.findIndex((item) => item.id === updateData.id);
      //       const updatedArray = [...prev];
      //       updateData['date']=updateData.end,
      //       updatedArray[index] = {
      //       ...updateData,
      //       };
      //       return updatedArray;
      //   });
      // }
      const res=copyDataForapi.filter((copy)=>copy.sposedId !=future.sposedId)
      setCopyDataForapi(res)
      eventList.forEach((item) => {
        if (item.sposedId == updateData.sposedId) {
          item["date"] = formetTime(updateData.end);
          item["user_id"] = updateData.resource;
          item["is_overlapped"] = false;
        }
      });
      setUpdateOflineShift((prev) => {
        const index = prev.findIndex((item) => item.shift_id === (updateData.parentId === '' ? updateData.id : updateData.parentId));
        if (index !== -1) {
          const updatedArray = [...prev];
          updatedArray[index] = {
            shift_id: updateData.parentId =='' ?  updateData.id : updateData.parentId,
            date: formetTime(updateData.end),
            user_id: updateData.resource,
            future_shifts_edit: future,
          };
          return updatedArray;
        } else {
          return [
            ...prev,
            {
              shift_id: updateData.parentId =='' ?  updateData.id : updateData.parentId,
              date: formetTime(updateData.end),
              user_id: updateData.resource,
              future_shifts_edit: future,
            },
          ];
        }
      });
      setDraftButtonDisable(false)
      setReCureEditModal(false);
      setOflineMode(true)
     }else{
      setEventList((prev) => {
        const index = prev.findIndex((item) => item.sposedId === updateData.sposedId);
          const updatedArray = [...prev];
          updateData["start"] = `${formetTime(updateData.date)}T${
            updateData.start_time ? updateData.start_time : "00:00:00"
          }`;
          updateData["end"] = `${formetTime(updateData.date)}T${
            updateData.end_time ? updateData.end_time : "00:00:00"
          }`;
          updateData["resource"] = updateData.user_id;
          updatedArray[index] = {
          ...updateData,
          };
          return updatedArray;
      });
      setReCureEditModal(false);
     }


    // console.log(future, 'future')
    // console.log(updateData, "this is for update");
    // let userId = [];
    // userId.push(updateData.resource);
    // const data = {
    //   user_id: updateData.resource,
    //   title: updateData.title,
    //   date: formetTime(updateData.end),
    //   full_day: updateData.full_day,
    //   start_time: updateData.start_time != null ? updateData.start_time : "00:00:00",
    //   end_time: updateData.end_time != null ? updateData.end_time : "00:00:00",
    //   color: updateData.color != null ? updateData.color : "",
    //   geo_fence: updateData.geo_fence,
    //   latitude: updateData.latitude != null ? updateData.latitude : "",
    //   longitude: updateData.longitude != null ? updateData.longitude : "",
    //   address: updateData.address != null ? updateData.address : "",
    //   draft: updateData.draft,
    //   hide_time: updateData.hide,
    //   future_shifts_edit: future,
    //   offline: true

    //   ///onlyforAddd
    //   // user_ids: userId
    // };
    // const data2 = {
    //   user_id: updateData.resource,
    //   title: updateData.title,
    //   date: formetTime(updateData.end),
    //   full_day: updateData.full_day,
    //   start_time: updateData.start_time != null ? updateData.start_time : "00:00:00",
    //   // end_time: updateData.end_time !=null?updateData.end_time:"00:00:00" ,
    //   color: updateData.color != null ? updateData.color : "",
    //   geo_fence: updateData.geo_fence,
    //   latitude: updateData.latitude != null ? updateData.latitude : "",
    //   longitude: updateData.longitude != null ? updateData.longitude : "",
    //   address: updateData.address != null ? updateData.address : "",
    //   draft: updateData.draft,
    //   hide_time: updateData.hide,
    //   future_shifts_edit: future,
    //   offline: true

    //   ///onlyforAddd
    //   // user_ids: userId
    // };

    // //update

    // fetch(`${baseUrl}/mgmt/rota-shifts/${updateData.id}?_method=PUT `, {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     Authorization: `Bearer ${authtoken}`,
    //   },
    //   body: JSON.stringify(updateData.full_day == "1" ? data2 : data),
    // })
    //   .then((resp) => {
    //     resp.json().then((data) => {
    //       if (data.metadata) {
    //         getRotaCalendar();
    //         setReCureEditModal(false)
    //         if (data.metadata.success) {
    //           toast.success(data.metadata.message);
    //         } else if (!data.metadata.success) {
    //           if (Array.isArray(data.metadata.message)) {
    //             Object.values(data.metadata.message).map((msg) => {
    //               toast.error(msg);
    //             });
    //           } else {
    //             toast.error(data.metadata.message);
    //           }
    //         }
    //       }
    //     });
    //   })
    //   .catch((err) => {
    //     console.log(err);
    //     toast.error("Opps something wents wronge");
    //   });
  };

  const handleMoveForSingle = async (some,comingFromDraft) => {
    // setUpdateOflineShift(prev => [...prev, {shift_id:some.parentId =='' ?  some.id : some.parentId,date:formetTime(some.end),user_id:some.resource,future_shifts_edit:0}])
        const isAllow=await checkValidation(some,1)
    if(isAllow){
    //  if(comingFromDraft){
    //    setEventList((prev) => {
    //      const index = prev.findIndex((item) => item.id === some.id);
    //        const updatedArray = [...prev];
    //        some['date']=some.end,
    //        updatedArray[index] = {
    //        ...some,
    //        };
    //        return updatedArray;
    //    });
    //  }
     if(some.isICopyed){
      setCopyDataForapi((prev) => {
        const index = prev.findIndex((item) => item.sposedId ==some.sposedId);

       
          const updatedArray = [...prev];
          updatedArray[index] = {
            shift_id: some.parentId =='' ?  some.id : some.parentId,
            date: formetTime(some.end),
            user_id: some.resource,
            sposedId:some.sposedId
          };
          return updatedArray;
      });

      eventList.forEach((item) => {
        if (item.sposedId == some.sposedId) {
          item["date"] = formetTime(some.end);
          item["user_id"] = some.resource;
          item["is_overlapped"] = false;
        }
      });
     }else{
      console.log(some,"hurrahhhhhh")
      // const res=copyDataForapi.filter((copy)=>copy.sposedId !=some.sposedId)
      // setCopyDataForapi(res)
      eventList.forEach((item) => {
        if (item.sposedId == some.sposedId) {
          item["date"] = formetTime(some.end);
          item["user_id"] = some.resource;
          item["is_overlapped"] = false;
        }
      });
      setUpdateOflineShift((prev) => {
        const index = prev.findIndex((item) => item.shift_id === (some.parentId === '' ? some.id : some.parentId));
        if (index !== -1) {
          const updatedArray = [...prev];
          updatedArray[index] = {
            shift_id: some.parentId =='' ?  some.id : some.parentId,
            date: formetTime(some.end),
            user_id: some.resource,
            future_shifts_edit: 0,
          };
          return updatedArray;
        } else {
          return [
            ...prev,
            {
              shift_id: some.parentId =='' ?  some.id : some.parentId,
              date: formetTime(some.end),
              user_id: some.resource,
              future_shifts_edit: 0,
            },
          ];
        }
      });
     }
     setDraftButtonDisable(false)
      setOflineMode(true)
    }else{
      setEventList((prev) => {
        const index = prev.findIndex((item) => item.sposedId === some.sposedId);
          const updatedArray = [...prev];
          some["start"] = `${formetTime(some.date)}T${
            some.start_time ? some.start_time : "00:00:00"
          }`;
          some["end"] = `${formetTime(some.date)}T${
            some.end_time ? some.end_time : "00:00:00"
          }`;
          some["resource"] = some.user_id;
          updatedArray[index] = {
          ...some,
          };
          return updatedArray;
      });
    }
    // console.log(some, "this is for update");
    // let userId = [];
    // userId.push(some.resource);
    // const data = {
    //   user_id: some.resource,
    //   title: some.title,
    //   date: formetTime(some.end),
    //   full_day: some.full_day,
    //   start_time: some.start_time != null ? some.start_time : "00:00:00",
    //   end_time: some.end_time != null ? some.end_time : "00:00:00",
    //   color: some.color != null ? some.color : "",
    //   geo_fence: some.geo_fence,
    //   latitude: some.latitude != null ? some.latitude : "",
    //   longitude: some.longitude != null ? some.longitude : "",
    //   address: some.address != null ? some.address : "",
    //   draft: some.draft,
    //   hide_time: some.hide,
    //   offline: true

    //   ///onlyforAddd
    //   // user_ids: userId
    // };
    // const data2 = {
    //   user_id: some.resource,
    //   title: some.title,
    //   date: formetTime(some.end),
    //   full_day: some.full_day,
    //   start_time: some.start_time != null ? some.start_time : "00:00:00",
    //   // end_time: some.end_time !=null?some.end_time:"00:00:00" ,
    //   color: some.color != null ? some.color : "",
    //   geo_fence: some.geo_fence,
    //   latitude: some.latitude != null ? some.latitude : "",
    //   longitude: some.longitude != null ? some.longitude : "",
    //   address: some.address != null ? some.address : "",
    //   draft: some.draft,
    //   hide_time: some.hide,
    //   future_shifts_edit: 0,
    //   offline: true
    //   ///onlyforAddd
    //   // user_ids: userId
    // };

    // //update

    // fetch(`${baseUrl}/mgmt/rota-shifts/${some.parentId =='' ?  some.id : some.parentId}?_method=PUT `, {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     Authorization: `Bearer ${authtoken}`,
    //   },
    //   body: JSON.stringify(some.full_day == "1" ? data2 : data),
    // })
    //   .then((resp) => {
    //     resp.json().then((data) => {
    //       if (data.metadata) {
    //         getRotaCalendar();
    //         if (data.metadata.success) {
    //           toast.success(data.metadata.message);
    //         } else if (!data.metadata.success) {
    //           if (Array.isArray(data.metadata.message)) {
    //             Object.values(data.metadata.message).map((msg) => {
    //               toast.error(msg);
    //             });
    //           } else {
    //             toast.error(data.metadata.message);
    //           }
    //         }
    //       }
    //     });
    //   })
    //   .catch((err) => {
    //     console.log(err);
    //     toast.error("Opps something wents wronge");
    //   });
  };
  console.log(selectedUsers, "here the selected user");
  const dataSearch = usersList.filter((user) => {
    let text2 = search.toLowerCase();
    const usered = text2 ? user?.name?.toLowerCase().includes(text2) : true;
    return usered;
  });

  const onPublishClick = async () => {
    const response = await fetch(
      `${baseUrl}/mgmt/publish-rota-shifts/${rotaId}`,
      {
        headers: {
          Authorization: `Bearer ${authtoken}`,
        },
      }
    );
    const data = await response.json();
    if (data.metadata.success) {
      toast.success(data.metadata.message);
      getRotaCalendar();
    } else if (!data.metadata.success) {
      Object.values(data.metadata.message).map((msg) => {
        toast.error(msg);
      });
    }
  };

  // Custom option component to display color and label
  const CustomOption = ({ innerProps, label, data }) => (
    <div
      {...innerProps}
      style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
    >
      <div
        style={{
          padding: 10,
          backgroundColor: data.value,
          width: "20px",
          margin: 10,
          height: "20px",
          marginRight: "10px",
          borderRadius: 10,
        }}
      ></div>
      <div>{label}</div>
    </div>
  );

  // Custom value component to display color and label
  const CustomValue = ({ innerProps, label, data }) => (
    <div {...innerProps} style={{ display: "flex", alignItems: "center" }}>
      <div
        style={{
          backgroundColor: data.value,
          width: "20px",
          height: "20px",
          padding: 10,
          margin: 10,
          marginRight: "10px",
          borderRadius: 10,
        }}
      ></div>
      {label}
    </div>
  );

  // Function to format the option label
  const formatOptionLabel = ({ label, value }) => (
    <div style={{ display: "flex", alignItems: "center" }}>
      <div
        style={{
          padding: 10,
          backgroundColor: value,
          margin: 10,
          width: "20px",
          height: "20px",
          marginRight: "10px",
        }}
      ></div>
      {label}
    </div>
  );

  const deleteOverlapShifts = () => {
    setOverLapModalLoading(true);
    const url=`mgmt/rotas/${rotaId}/delete-overlapped-shifts`
    fetch(`${baseUrl}/${url}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.metadata.success) {
          toast.success(data.metadata.message);
          moveToLive()
          setOverLapModalLoading(false);
          setOverLapModal(false)
        } else if (!data.metadata.success) {
          setOverLapModalLoading(false);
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
        
        } else {
          toast.error(`Something went wrong`);
        }
      }).catch(()=>{
        setOverLapModalLoading(false)
      })
  };

  const removeEvent = (isDraft) => {
    setAddLoading(true);
    const url=`mgmt/rota-shifts/${myselectedShift}`
    const draftUrl=`mgmt/draft-rota-shifts/${myselectedShift}`
    fetch(`${baseUrl}/${isDraft ? draftUrl : url}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setAddLoading(false);
        if (data.metadata.success) {
          toast.success(data.metadata.message);
          setReCureDeleteModal(false);
          setDeleteConfirmation(false);
          getRotaCalendar();
        } else if (!data.metadata.success) {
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
        
        } else {
          toast.error(`Something went wrong`);
        }
      });
  };
  const removeFutureShift = (isDraft) => {
    const url=`mgmt/delete-future-shifts/${myselectedShift}`
    const draftUrl=`mgmt/delete-future-draft-shifts/${myselectedShift}`
    setAddLoading(true);
    fetch(`${baseUrl}/${isDraft ? draftUrl : url}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
    setAddLoading(false);
        if (data.metadata.success) {
          toast.success(data.metadata.message);
          setReCureDeleteModal(false);
          getRotaCalendar();
        } else if (!data.metadata.success) {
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
        
        } else {
    setAddLoading(false);
          toast.error(`Something went wrong`);
        }
      });
  };

  const selectProps = {
    mode: "multiple",
    style: {
      width: "100%",
    },
    value: selectedUsers,
    options: rotaUsers,
    onChange: (newValue) => {
      setselectedUsers(newValue);
    },
    placeholder: "Select Users...",
    maxTagCount: "responsive",
  };

  let TEMPLATES = [
    {
      shiftTitle: "Morning shift",
      startTime: new Date(),
      endTime: new Date(),
      allDay: false,
      shiftColor: "#ffff",
    },
    {
      shiftTitle: "Shift shift",
      startTime: "09:00AM",
      endTime: "17:30PM",
      allDay: true,
      shiftColor: "#ffff",
    },
  ];
  const handleDatesChange = ({ startDate, endDate }) => {
    setStartDate(startDate);
    setEndDate(endDate);
    const formattedStartDate = startDate ? startDate.format("YYYY-MM-DD") : "";
    const formattedEndDate = endDate ? endDate.format("YYYY-MM-DD") : "";
    setShowStartDate(formattedStartDate);
    setShowEndDate(formattedEndDate);
  };

  const handleFocusChange = (focusedInput) => {
    console.log(focusedInput);
    setFocusedInput(focusedInput);
  };
  const handleSetDefaultDates = (dd, dd2) => {
    setStartDate(moment(dd));
    setEndDate(moment(dd2));
  };
  const handleCancel = () => {
    setPikerModal(false);
  };
  const handleOk = () => {
    if (showEndDate == "") {
      setShiftdate(showStartDate);
      setEndDate(startDate);
    }
    setPikerModal(false);
  };

  const handleRepeat = (e) => {
    setRepeatValue(e);
    setRepeat(e.value);
    if (e.value == "never") {
      setEndRepeat(false);
    }
  };

  const handlePickerChange = (e) => {
    console.log(e);
    if (e == null) {
      setStartDate(null);
      setEndDate(null);
    } else {
      setEndDate(e[1]);
      setStartDate(e[0]);
    }
  };

  console.log(eventList,"hahdhasdsad")
  const timeArray = [
    { label: "12:00 am", value: "00:00:00" },
    { label: "0:30 am", value: "00:30:00" },
    { label: "1:00 am", value: "01:00:00" },
    { label: "1:30 am", value: "01:30:00" },
    { label: "2:00 am", value: "02:00:00" },
    { label: "2:30 am", value: "02:30:00" },
    { label: "3:00 am", value: "03:00:00" },
    { label: "3:30 am", value: "03:30:00" },
    { label: "4:00 am", value: "04:00:00" },
    { label: "4:30 am", value: "04:30:00" },
    { label: "5:00 am", value: "05:00:00" },
    { label: "5:30 am", value: "05:30:00" },
    { label: "6:00 am", value: "06:00:00" },
    { label: "6:30 am", value: "06:30:00" },
    { label: "7:00 am", value: "07:00:00" },
    { label: "7:30 am", value: "07:30:00" },
    { label: "8:00 am", value: "08:00:00" },
    { label: "8:30 am", value: "08:30:00" },
    { label: "9:00 am", value: "09:00:00" },
    { label: "9:30 am", value: "09:30:00" },
    { label: "10:00 am", value: "10:00:00" },
    { label: "10:30 am", value: "10:30:00" },
    { label: "11:00 am", value: "11:00:00" },
    { label: "11:30 am", value: "11:30:00" },
    { label: "12:00 pm", value: "12:00:00" },
    { label: "12:30 pm", value: "12:30:00" },
    { label: "1:00 pm", value: "13:00:00" },
    { label: "1:30 pm", value: "13:30:00" },
    { label: "2:00 pm", value: "14:00:00" },
    { label: "2:30 pm", value: "14:30:00" },
    { label: "3:00 pm", value: "15:00:00" },
    { label: "3:30 pm", value: "15:30:00" },
    { label: "4:00 pm", value: "16:00:00" },
    { label: "4:30 pm", value: "16:30:00" },
    { label: "5:00 pm", value: "17:00:00" },
    { label: "5:30 pm", value: "17:30:00" },
    { label: "6:00 pm", value: "18:00:00" },
    { label: "6:30 pm", value: "18:30:00" },
    { label: "7:00 pm", value: "19:00:00" },
    { label: "7:30 pm", value: "19:30:00" },
    { label: "8:00 pm", value: "20:00:00" },
    { label: "8:30 pm", value: "20:30:00" },
    { label: "9:00 pm", value: "21:00:00" },
    { label: "9:30 pm", value: "21:30:00" },
    { label: "10:00 pm", value: "22:00:00" },
    { label: "10:30 pm", value: "22:30:00" },
    { label: "11:00 pm", value: "23:00:00" },
    { label: "11:30 pm", value: "23:30:00" },
  ];

  function removeSeconds(timeStr) {
    console.log(timeStr,"ya hy all time ssdsdsd")
   const response= timeArray.find((item)=>item.value==timeStr)
   if(response==undefined){
     return timeStr
   }else{
   return response.label.toUpperCase()
   }
  //  return timeStr.substring(0, 5);
}


  function isBetweenStartAndEnd(startDate, endDate) {
    var currentDate = new Date();
    startDate = new Date(startDate);
    endDate = new Date(endDate);
    return startDate <= currentDate && currentDate <= endDate;
  }

  function isDateGreaterThanToday(inputDate) {
    var currentDate = new Date();

    var parsedDate = new Date(inputDate);

    return parsedDate > currentDate;
  }
  function adjustedEndDate(startDate, endDate) {
    startDate = new Date(startDate);
    endDate = new Date(endDate);

    if (startDate > endDate) {
        endDate.setMonth(endDate.getMonth() + 1);
    }

    return endDate;
}

  const deleteCurrentShifts = () => {
    // console.log(eventList,"eventlist--------")
    console.log(ableStartDate, "able start date");
    console.log(ableEndDate, "able end date");
    console.log(rotaPlannerDraft,"selectedRota")
   if(!rotaPlannerDraft){
    setMoveDraftModal(true)
    return
   }
    if (ableStartDate == "" && ableEndDate == "") {
      if (type == "week") {
        const startDate = new Date();
        const newd = new Date();
        const dayOfWeek = startDate.getDay();
        startDate.setDate(startDate.getDate() - dayOfWeek);


        const endDate = new Date();
        endDate.setDate(endDate.getDate() + (6 - dayOfWeek));

        const filteredArr = eventList.filter((item) => {
          const itemDate = new Date(item.date);
          return itemDate >= startDate && itemDate <= endDate;
        });
        console.log(filteredArr, "this is filter array");

        const currentDate = new Date();
        currentDate.setDate(currentDate.getDate() + 1);

        const formattedDay = currentDate.getDate() < 10
          ? `0${currentDate.getDate()}`
          : currentDate.getDate();

        const formattedMonth = (currentDate.getMonth() + 1) < 10
          ? `0${currentDate.getMonth() + 1}`
          : currentDate.getMonth() + 1;

        const formattedYear = currentDate.getFullYear();

        const formattedDate = `${formattedYear}-${formattedMonth}-${formattedDay}`;
        const finalEndDate = `${new Date(
          endDate
        ).getFullYear()}-${formattedMonth}-${new Date(endDate).getDate() < 10
          ? `0${new Date(endDate).getDate()}`
          : new Date(endDate).getDate()
          }`;
        console.log(finalEndDate, "formatted date");

        // console.log("final date", finalStartDate)
        // console.log("final end date", finalEndDate)

        setNewStartDate(formattedDate);
        setNewEndDate(adjustedEndDate(formattedDate, finalEndDate).toISOString().slice(0, 10));

        // setNewStartDate()

        setDeleteShifts(filteredArr);
        setDeleteShiftModal(true);
      }
      // if(type=='month'){
      //   const monthStartDate=new Date(date.getFullYear(), date.getMonth(), 1);
      //   const nextMonth = new Date(date.getFullYear(), date.getMonth() + 1, 1);
      //   const monthEndDate= new Date(nextMonth - 1);

      //   const
      // }
    } else {
      console.log("else state start", ableStartDate.getDate() + 1);
      console.log("else state end", ableEndDate.getDate() + 1);

      const filteredArr = eventList.filter((item) => {
        const itemDate = new Date(item.date);
        return itemDate >= ableStartDate && itemDate < ableEndDate;
      });
      if (filteredArr.length == 0) {
        toast.error("You dont have any Shift to delete");
        return;
      }
      setDeleteShifts(filteredArr);
      console.log(filteredArr, "this is filter array");
      setDeleteShiftModal(true);
    }
  };


  const publishCurrentShifts = () => {
    console.log(eventList, "eventlist--------");
    console.log(ableStartDate, "able start date");
    console.log(ableEndDate, "able end date");

    if (ableStartDate == "" && ableEndDate == "") {
      if (type == "week") {
        const startDate = new Date();
        const dayOfWeek = startDate.getDay();
        startDate.setDate(startDate.getDate() - dayOfWeek);

        const endDate = new Date();
        endDate.setDate(endDate.getDate() + (6 - dayOfWeek));

        const filteredArr = eventList.filter((item) => {
          const itemDate = new Date(item.date);
          return (
            itemDate >= startDate && itemDate <= endDate && item.draft == "1"
          );
        });
        console.log(filteredArr, "this is filter array");
        // if (filteredArr.length == 0) {
        //   toast.error("You dont have any Shift to Publish");
        //   return;
        // }
        const currentDate = new Date();
        currentDate.setDate(currentDate.getDate() + 1);

        const formattedDay = currentDate.getDate() < 10
          ? `0${currentDate.getDate()}`
          : currentDate.getDate();

        const formattedMonth = (currentDate.getMonth() + 1) < 10
          ? `0${currentDate.getMonth() + 1}`
          : currentDate.getMonth() + 1;

        const formattedYear = currentDate.getFullYear();

        const formattedDate = `${formattedYear}-${formattedMonth}-${formattedDay}`;
        const finalEndDate = `${new Date(
          endDate
        ).getFullYear()}-${formattedMonth}-${new Date(endDate).getDate() < 10
          ? `0${new Date(endDate).getDate()}`
          : new Date(endDate).getDate()
          }`;
        console.log(finalEndDate, "formatted date");

        // console.log("final date", finalStartDate)
        // console.log("final end date", finalEndDate)

        setNewStartDate(formattedDate);
        setNewEndDate(adjustedEndDate(formattedDate, finalEndDate).toISOString().slice(0, 10));

        setPublishShiftArray(filteredArr);
        setPublishShiftModal(true);
      }
      // if(type=='month'){
      //   const monthStartDate=new Date(date.getFullYear(), date.getMonth(), 1);
      //   const nextMonth = new Date(date.getFullYear(), date.getMonth() + 1, 1);
      //   const monthEndDate= new Date(nextMonth - 1);

      //   const
      // }
    } else {
      console.log("this", eventList);
      const filteredArr = eventList.filter((item) => {
        const itemDate = new Date(item.date);
        return (
          itemDate >= ableStartDate && itemDate < ableEndDate && item.draft == 1
        );
      });
      // if (filteredArr.length == 0) {
      //   toast.error("You dont have any Shift to Publish");
      //   return;
      // }
      console.log(filteredArr, "this is filter array");
      setPublishShiftArray(filteredArr);
      setPublishShiftModal(true);
    }
  };

  const openPublishModel = (date) => {
    console.log("eventList", eventList);
    const currentDate = new Date(date);
    const currentMonth = currentDate.getMonth() + 1; // Add 1 because months are zero-based

    // Add a leading zero for single-digit months
    const formattedMonth =
      currentMonth < 10 ? `0${currentMonth}` : currentMonth;
    const formattedDate =
      currentDate.getDate() < 10
        ? `0${currentDate.getDate()}`
        : currentDate.getDate();

    const final = `${currentDate.getFullYear()}-${formattedMonth}-${formattedDate}`;
    console.log(final);
    const filteredArr = eventList.filter((item) => {
      // return item.date == final && item.draft == 1;
      if(item.date == final){
        if(item.draft == 1){
          return item
        }else if(!item.hideTime){
          return item
        }else{

        }
      }
    });
    const notificationSending = eventList.filter((item) => {
      return item.date == final;
    });
    // notificationSending.map((shift) => {
    //   SendNotifaction(
    //     "Publish",
    //     `Your Shifts is published of ${final}`,
    //     shift.user_id,
    //     "",
    //   );
    // })
    setCurrentPublishDate(final);
    if (filteredArr.length == 0) {
      if(rota?.is_draft){
        return toast.error('You dont have any Shift to Publish')
      }else{
        setFilterdCurrentDaysShit(notificationSending);
        setNotificationModal(true);
        // toast.error('You dont have any Shift to Publish')
        return;
      }
    }
    setConfirmPublishModal(true);
  };


  const openDeleteModel = (date) => {
    console.log("eventList", eventList);
    const currentDate = new Date(date);
    const currentMonth = currentDate.getMonth() + 1; // Add 1 because months are zero-based

    // Add a leading zero for single-digit months
    const formattedMonth =
      currentMonth < 10 ? `0${currentMonth}` : currentMonth;
    const formattedDate =
      currentDate.getDate() < 10
        ? `0${currentDate.getDate()}`
        : currentDate.getDate();

    const final = `${currentDate.getFullYear()}-${formattedMonth}-${formattedDate}`;
    console.log(final);
    const filteredArr = eventList.filter((item) => {
      return item.date == final;
    });
    console.log(filteredArr, "daily publish array");
    // if (filteredArr.length == 0) {
    //   toast.error("You dont have any shift to delete");
    //   return;
    // }
    setCurrentPublishDate(final);
   
      setConfirmDeleteModal(true);

  };

  const renderDay = (args) => {
    console.log("render day", args);
    const date = args.date;
    const dayNr = date.getDay();
    // const task = milestones.find((obj) => { return +new Date(obj.date) === +date }) || {};

    const date1 = `${new Date(date).getDate()}-${new Date(date).getMonth() +
      1}-${new Date(date).getFullYear()}`;
    const currentdate = `${new Date().getDate()}-${new Date().getMonth() +
      1}-${new Date().getFullYear()}`;

    const isToday = date1 == currentdate ? true : false;


    return (
      <div className="header-template-container">
        <div style={{}} className="p-2 header-template-date">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: isToday ? "black" : "",
              color: isToday ? "white" : "",
              borderRadius: isToday ? 6 : 0,
            }}
            className="header-template-day-name"
          >
            {formatDate("DD DDD MMM YYYY", date)}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            className="row"
          >
            <div className="header-template-day m-1">
              <button
                onClick={() => openPublishModel(date)}
                style={{ backgroundColor: "black" }}
                className="myRotaButtons"
                disabled={Oflinemode}
                success
              >
                Publish Times
              </button>
            </div>
            <div className="header-template-day m-1">
            <a
            className="btn btn-icon btn-light btn-hover-danger btn-sm"
            onClick={() => openDeleteModel(date)}
          >
            <span className="svg-icon svg-icon-md svg-icon-danger">
              <SVG 
            title="Delete"
              src={toAbsoluteUrl("/media/svg/icons/General/Trash.svg")} />
            </span>
          </a>
              {/* <button
                onClick={() => openDeleteModel(date)}
                style={{ backgroundColor: "red", color: "white" }}
                className="myRotaButtons"
                disabled={Oflinemode}
              >
                Delete
              </button> */}
            </div>
          </div>
        </div>
        {/* <div className="header-template-task" style={{ background: task.color }}>{task.name}</div> */}
      </div>
    );
  };

  const publishDay = () => {
    setSinglePublishLoading(true);
    const url=`mgmt/daily-publish-rota/${rotaId}/shifts/${currentPublishDate}`
    const draftUrl=`mgmt/daily-publish-draft-rota/${rotaId}/shifts/${currentPublishDate}`
    fetch(`${baseUrl}/${rotaPlannerDraft ? draftUrl : url }`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setSinglePublishLoading(false);
        if (data.metadata.success) {
          const filteredArr = eventList.filter((item) => {
            return item.date == currentPublishDate;
          });
          console.log(filteredArr, "hawa ma hok malang");

          const idArray = [];
          filteredArr.map((shi) => {
            if (!idArray.includes(shi.user_id)) {
              idArray.push(shi.user_id);
            } else {
            }
          });
          console.log(idArray);
if(rota?.is_draft==false){
  idArray.map((id) => {
    SendNotifaction(
      "Publish",
      `Your Shifts is published of ${currentPublishDate}`,
      id,
      ""
    );
  });
}
          if (!notificationModal) {
            toast.success(data.metadata.message);
            setConfirmPublishModal(false);
          } else {
            toast.success("Notification send successfully");
            setNotificationModal(false);
          }

          getRotaCalendar();
        } else if (!data.metadata.success) {
        setConfirmPublishModal(false);
        setNotificationModal(false);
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
        
        } else {
        setConfirmPublishModal(false);
          toast.error(`Something went wrong`);
        }
      })
      .catch((err) => {
        setConfirmPublishModal(false);
        setSinglePublishLoading(false);
        console.log("err", err);
      });
  };
  const deleteDay = (drafter) => {
    
    setSingleDeleteLoading(true);
    const url=`mgmt/daily-delete-rota-shifts/${currentPublishDate}`
    const draftUrl=`mgmt/daily-delete-draft-rota/${rotaId}/shifts/${currentPublishDate}`
    fetch(`${baseUrl}/${drafter ? draftUrl : url}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setSingleDeleteLoading(false);
        if (data.metadata.success) {
          const filteredArr = eventList.filter((item) => {
            return item.date == currentPublishDate && item.draft == "1";
          });
          console.log(filteredArr, "hawa ma hok malang");

          const idArray = [];
          filteredArr.map((shi) => {
            if (!idArray.includes(shi.user_id)) {
              idArray.push(shi.user_id);
            } else {
            }
          });
          console.log(idArray);

          // idArray.map((id) => {
          //   SendNotifaction(
          //     "Publish",
          //     `Your Shifts is published of ${currentPublishDate}`,
          //     id,
          //     "",
          //   );
          // })
          toast.success(data.metadata.message);
          setConfirmDeleteModal(false);
          getRotaCalendar();
        } else if (!data.metadata.success) {
          setConfirmDeleteModal(false);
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
        
          setSingleDeleteLoading(false);
        } else {
          setConfirmDeleteModal(false);
          toast.error(`Something went wrong`);
          setSingleDeleteLoading(false);
        }
      })
      .catch((err) => {
        setSingleDeleteLoading(false);
        setConfirmDeleteModal(false);
        console.log("err", err);
      });
  };

  const closeDrawer = () => {
    setIsFullday(false);
    setHideShow(false);
    setstartTime({
      label: "9:00 am",
      value: "09:00:00",
    })
    setendTime({
      label: "6:00 pm",
      value: "18:00:00",
    })
    setDraft(false);
    setIsGeoFence(false);
    setHideShow(false);
    setColor("");
    setShowEndDate("");
    setShowStartDate("");
    setEndDate(null);
    setStartDate(null);
    setDefaultColor(null);
    setselectedUsers([]);
    setEndRepeat(false);
    setSelectedOption("");
    setSelectedTemplate("");
    setIsDrawerOpen(false);
    setValueOftitme({});
    setRepeatValue({ label: "Never", value: "never" });
    setRepeat("never");
    setEndRepeatValue({ label: "Never", value: "never" });
    setEndRepeatDate("");
    setShowTextBox(false);
    setTitle("")
  };
  console.log(usersList, "here is the list");

  const onTemplateShiftClick = (shift) => {
    setEndRepeat(false);
    setEndRepeatDate("");
    scrollRef.current.scrollIntoView({
      behavior: "smooth",
    });

    setShowTextBox(true);
    const getTitle = titlesArry.find((tt) => tt.value == shift.title);
    if (getTitle == undefined) {
      handleTiming({ label: "Other", value: "Other" });
      setTitle(shift.title);
    } else {
      handleTiming(getTitle);
    }
    setSelectedTemplate(shift.id);
    setIsFullday(shift.full_day);
    setIsGeoFence(shift.geo_fence);
    const gettingRepeat = repeatoptions.find((rr) => rr.value == shift.repeat);
    handleRepeat(gettingRepeat);
    // setRepeat(shift.repeat)

    const resultant = colorOptions.find((item) => item.value == shift.color);

    setDefaultColor(resultant);
    setEndDate(new Date(shift.end_date));
    setStartDate(new Date(shift.start_date));
    // handleSetDefaultDates(
    //   shift.start_date,
    //   shift.end_date
    // );

    setColor(shift.color);
    const findStartTime = timeArray.find(
      (item) => item.value == shift.start_time
    );
    const findEndTime = timeArray.find((sigletime) =>
      (sigletime.value == shift.end_time) == null ? "18:00:00" : shift.end_time
    );


    if(shift.end_time){
      setendTime({
        label:removeSeconds(shift.end_time),
        value: shift.end_time
      })
    }else{
      setendTime({ label: "12:00 am", value: "00:00:00" })
    }

    // setstartTime(
    //   `${shift.start_date}T${shift.start_time
    //     ? shift.start_time
    //     : "00:00:00"
    //   }`
    // );
    // setendTime(
    //   `${shift.end_date}T${shift.end_time ? shift.end_time : "00:00:00"
    //   }`
    // );

    console.log(findEndTime, "here it ismdm,sldsad");
    setstartTime(findStartTime);

    // const users = shift.users.map(user => ({
    //   label: user.username,
    //   value: user.user_id
    // }));
    const users = shift.users.map((user) => user.user_id);
    setselectedUsers(users);

    if (shift.repeat_end_date != null) {
      setEndRepeatValue({ label: "Select Date", value: "date" });
      setEndRepeatDate(formatDateEndRepeat2(shift.repeat_end_date));
      setEndRepeat(true);
    } else {
      setEndRepeat(false);
      setEndRepeatDate("");
      setEndRepeatValue({ label: "Never", value: "never" });
    }
  };

  const sendItKnow = () => {
    filterdCurrentDaysShit.map((shift) => {
      if(rota?.is_draft==false){
      SendNotifaction(
        "Publish",
        `Your Shifts is published of ${currentPublishDate}`,
        shift.user_id,
        ""
      );
      }
    });
    toast.success("Notification send successfully");
    setNotificationModal(false);
  };

  console.log(copyDataForapi, "hurrahhhhhh");
  console.log(updateOflineShift, "hurrahhhhhh2222222222");

  const HandleOfilineShifts = () => {
    setCopyOflineLoading(true);
    const data = {
      copy_shifts: copyDataForapi,
      move_shifts: updateOflineShift
    };
    const url=`mgmt/rotas/${rotaId}/move-and-copy-local-shifts`
    const draftUrl=`mgmt/rotas/${rotaId}/move-and-copy-local-draft-shifts`
    fetch(`${baseUrl}/${rotaPlannerDraft ? draftUrl : url}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authtoken}`,
      },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((data) => {
        getRotaCalendar();

        if (data.metadata.success) {
          toast.success(data.metadata.message);
          setIsDrawerOpen(false);
          setShiftdate("");
          setEndRepeat(false);
          setIsFullday(false);
          setstartTime({ label: "9:00 am", value: "09:00:00" });
          setendTime({ label: "6:00 pm", value: "18:00:00" });
          setTitle("");
          setConfirmModal(false);
        } else if (!data.metadata.success) {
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
          setOflineMode(false)
          setCopyOflineLoading(false);
        } else {
          toast.error(`Something went wrong`);
          setCopyOflineLoading(false);
        }
      })
      .catch((err) => {
        console.log(err);
        setCopyOflineLoading(false);
      });
  };


  const checkValidation = async (shift, forWhat) => {
    console.log(shift)
    const data = {
      shift_id: shift.parentId =='' ?  shift.id : shift.parentId,
      date: formetTime(shift.end),
      user_id: shift.resource,
      update: forWhat,
    };

    // const url=`mgmt/move-and-copy-shifts-validation-check`
    const draftUrl=`mgmt/move-and-copy-draft-shifts-validation-check`
    try {
      const response = await fetch(`${baseUrl}/${draftUrl}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authtoken}`,
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (responseData.metadata) {
        if (responseData.metadata.success) {
          return true;
        } else {
          if (toString.call(responseData.metadata.message) === "[object Object]") {
            const errorMessageArray = Object.values(responseData.metadata.message).flatMap((messages) => messages);
            errorMessageArray.forEach((message) => toast.error(message));
          } else if (toString.call(responseData.metadata.message) === "[object Array]") {
            Object.values(responseData.metadata.message).map((msg) => {
              toast.error(msg);
            });
          } else {
            toast.error(responseData.metadata.message);
          }
          return false;
        }
      } else {
        toast.error(`Something went wrong`);
        return false;
      }
    } catch (error) {
      console.log(error);
      return false;
    }
  };
  const myReloader=()=>{
    setSettingmodal(false)
    getAllTitle()
    getRotaCalendar()
  }



  const moveAllShiftsToDraft = () => {
    setMoveDraftModalLoading(true)
    fetch(`${baseUrl}/mgmt/rota-shifts/${rotaId}/move-to-draft`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())

      .then((data) => {
         if(data.metadata){
          if(data.metadata.success){
            rota['is_draft']=true
            getRotaCalendar()
            toast.success(data.metadata.message)
          }else {
            setMoveDraftModalLoading(false)
            setMoveDraftModal(false)
            if (toString.call(data.metadata.message) === "[object Object]") {
              const errorMessageArray = Object.values(data.metadata.message).flatMap((messages) => messages);
              errorMessageArray.forEach((message) => toast.error(message));
            } else if (toString.call(data.metadata.message) === "[object Array]") {
              Object.values(data.metadata.message).map((msg) => {
                toast.error(msg);
              });
            } else {
              toast.error(data.metadata.message);
            }
          }
         }else{
          toast.error('Error occurred while processing your request')
         }
      })

      .catch((err) => {
        setMoveDraftModalLoading(false)
        setMoveDraftModal(false)
        console.log(err);
      });
  };


  const moveAllShiftsToDraftOnly = () => {
    return new Promise((resolve, reject) => {
      setMovingDraftLoading(true);
      fetch(`${baseUrl}/mgmt/rota-shifts/${rotaId}/move-to-draft-only`, {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${authtoken}`,
        },
      })
        .then((res) => res.json())
        .then(async (data) => {
          if (data.metadata) {
            if (data.metadata.success) {
              rota["is_draft"] = true;
              await getRotaCalendar();
              toast.success(data.metadata.message);
              setMovingDraftLoading(false);
              resolve(true);
            } else {
              setMovingDraftLoading(false);
              if (toString.call(data.metadata.message) === "[object Object]") {
                const errorMessageArray = Object.values(data.metadata.message).flatMap((messages) => messages);
                errorMessageArray.forEach((message) => toast.error(message));
              } else if (toString.call(data.metadata.message) === "[object Array]") {
                Object.values(data.metadata.message).map((msg) => {
                  toast.error(msg);
                });
              } else {
                toast.error(data.metadata.message);
              }
              resolve(false); 
            }
          } else {
            toast.error("Error occurred while processing your request");
            resolve(false); 
          }
        })
        .catch((err) => {
          setMovingDraftLoading(false);
          console.log(err);
          reject(err);
        });
    });
  };




  const moveAllShiftsToDraftOnlyForCopy = () => {
    return new Promise((resolve, reject) => {
      setMovingDraftLoading(true);
      fetch(`${baseUrl}/mgmt/rota-shifts/${rotaId}/move-to-draft-only`, {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${authtoken}`,
        },
      })
        .then((res) => res.json())
        .then(async (data) => {
          if (data.metadata) {
            if (data.metadata.success) {
              rota["is_draft"] = true;
              setRotaPlannerDraft(true)
              await getRotaCalendar().then((success) => {
                if (success) {
              toast.success(data.metadata.message);
              setMovingDraftLoading(false);
              resolve(true);
            }
          })
            } else {
              setMovingDraftLoading(false);
              if (toString.call(data.metadata.message) === "[object Object]") {
                const errorMessageArray = Object.values(data.metadata.message).flatMap((messages) => messages);
                errorMessageArray.forEach((message) => toast.error(message));
              } else if (toString.call(data.metadata.message) === "[object Array]") {
                Object.values(data.metadata.message).map((msg) => {
                  toast.error(msg);
                });
              } else {
                toast.error(data.metadata.message);
              }
              resolve(false); 
            }
          } else {
            toast.error("Error occurred while processing your request");
            resolve(false); 
          }
        })
        .catch((err) => {
          setMovingDraftLoading(false);
          console.log(err);
          reject(err);
        });
    });
  };

  const moveToLive = () => {
    setMoveDraftToLiveModalLoading(true)
    fetch(`${baseUrl}/mgmt/draft-rota-shifts/${rotaId}/move-to-live`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())

      .then((data) => {
         if(data.metadata){
          if(data.metadata.success){
            rota['is_draft']=false
            getRotaCalendar()
            toast.success(data.metadata.message)
          }else {
            setMoveDraftToLiveModalLoading(false)
            setMoveDraftToLiveModal(false)
            if (toString.call(data.metadata.message) === "[object Object]") {
              const errorMessageArray = Object.values(data.metadata.message).flatMap((messages) => messages);
              errorMessageArray.forEach((message) => toast.error(message));
            } else if (toString.call(data.metadata.message) === "[object Array]") {
              Object.values(data.metadata.message).map((msg) => {
                toast.error(msg);
              });
            } else {
              toast.error(data.metadata.message);
            }
          }
         }else{
          toast.error('Error occurred while processing your request')
         }
      })

      .catch((err) => {
        setMoveDraftToLiveModalLoading(false)
        setMoveDraftToLiveModal(false)
        console.log(err);
      });
  };

  const revertRota = () => {
    setRevertModalLoading(true)
    fetch(`${baseUrl}/mgmt/rotas/${rotaId}/revert-rota-shifts`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())

      .then((data) => {
         if(data.metadata){
          if(data.metadata.success){
            rota['is_draft']=false
            getRotaCalendar()
            toast.success(data.metadata.message)
          }else {
            setRevertModalLoading(false)
            setRevertModal(false)
            if (toString.call(data.metadata.message) === "[object Object]") {
              const errorMessageArray = Object.values(data.metadata.message).flatMap((messages) => messages);
              errorMessageArray.forEach((message) => toast.error(message));
            } else if (toString.call(data.metadata.message) === "[object Array]") {
              Object.values(data.metadata.message).map((msg) => {
                toast.error(msg);
              });
            } else {
              toast.error(data.metadata.message);
            }
          }
         }else{
          toast.error('Error occurred while processing your request')
         }
      })

      .catch((err) => {
        setRevertModalLoading(false)
        setRevertModal(false)
        console.log(err);
      });
  };
  const formatThen=(dateStr)=>{
const parts = dateStr?.split('/');
const formattedDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
return formattedDate
  }
  const handleFetchData=(startDate,endDate)=>{
    if (type === 'week') {
      const [startDate1, endDate1] = getStartEndDateCurrentMonth(new Date(startDate));
      const [startDate2, endDate2] = getStartEndDateCurrentMonth(new Date(endDate));
      
      const configerStartDate = startDate1.toISOString().split("T")[0];
      const configerEndDate = endDate2.toISOString().split("T")[0];
      console.log(validateStartDate,validateEndDate,"ada rasta apda")
      console.log(configerStartDate,configerEndDate,"ada rasta apda2")
      if ( configerEndDate !== validateEndDate) {
          setValidateStartDate(configerStartDate);
          setValidateEndDate(configerEndDate);
          getRotaCalendar(configerStartDate, configerEndDate);
      }
  }else{
    const start = new Date(startDate);
    const formattedStartDate = start.toLocaleDateString('en-GB', {year: 'numeric', month: '2-digit', day: '2-digit'});
    const end = new Date(endDate);
    end.setDate(end.getDate() - 1);
    const formattedEndDate = end.toLocaleDateString('en-GB', {year: 'numeric', month: '2-digit', day: '2-digit'});
    console.log(formatThen(formattedStartDate),"hello hello hello ..........");
    console.log(formatThen(formattedEndDate),"hello hello hello ..........");
    // if ( formatThen(formattedEndDate) !== validateEndDate) {
    setValidateStartDate(formatThen(formattedStartDate))
    setValidateEndDate(formatThen(formattedEndDate))
    getRotaCalendar(formatThen(formattedStartDate),formatThen(formattedEndDate))
  //  }
  }

  }
  return (
    <div className="">
       <div style={{display:"flex",justifyContent:"center"}}>
       {rota?.is_draft ? <div className="mt-7">
             <div><h3>Draft</h3></div>
          </div> :  <div className="mt-7">
          <div><h3>Live</h3></div></div>}
       </div>
  {movingDraftLoading &&  <div class="loader-overlay-calander">
    <div class="loader-calander"></div>
    <div class="content-behind-calander">
         <h3>Moving to draft...</h3>
    </div>
  </div>}
  {validatingLoading &&  <div class="loader-overlay-calander">
    <div class="loader-calander"></div>
    <div class="content-behind-calander">
         <h3>Loading...</h3>
    </div>
  </div>}
      <Link to={"/rota-groups"}>
        <BsFillArrowLeftCircleFill
          style={{
            fontSize: "2.5rem",
            color: "black",
            marginRight: "20px",
            textDecoration: "none",
          }}
        />
      </Link>
      {usersList.length == 0 && !tagLoading ? (
        <Alert
          message="Please Assign a User to This Rota Group"
          banner
          closable
        />
      ) : (
        ""
      )}
      <div className="d-flex justify-content-between">
        <div className="d-flex">
          <div>
            <label>
              <strong>Search</strong>
            </label>
            <input
              style={{ width: "200px" }}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Users"
              className="form-control"
            />
          </div>

          <div>
            <label>
              <strong>View</strong>
            </label>
            <select
              style={{ width: "200px" }}
              className="form-control mx-1"
              defaultValue={"week"}
              onChange={(e) => setType(e.target.value)}
            >
              {/* <option value={"day"}>Day</option> */}
              <option value={"week"}>Week</option>
              <option value={"month"}>Month</option>
              <option value={"year"}>Year</option>
            </select>
          </div>
          <div>
          {rotaPlannerDraft &&  <button
              // disabled={Oflinemode}
              style={{ width: "150px" }}
              onClick={()=>setRevertModal(true)}
              className="btn btn-primary mx-2 mt-7"
            >
              Revert
            </button>}

          {!rotaPlannerDraft  && <>
           
            {
            updateOflineShift.length>0 || copyDataForapi.length>0 && loadingRevertLive ? (
            <div
            className="mt-7"
              style={{
                display: "flex",
                justifyContent: "center",
                width: "150px",
              }}
            >
             {!copyOflineLoading && 
             <Spinner animation="border" />
             }
            </div>
          ) : 
              updateOflineShift.length>0 || copyDataForapi.length>0 && 
             <button
              style={{ width: "150px" }}
              onClick={()=>getRotaCalendar()}
              className="btn btn-primary mx-2 mt-7"
            >
              Revert
            </button>
            }
             </>}
            {rotaPlannerDraft && !Oflinemode &&  <button
              // disabled={Oflinemode}
              style={{ width: "150px" }}
              onClick={()=>{
                if(overLapShifts.length>0){
                   setOverLapModal(true)
                }else{
                  setMoveDraftToLiveModal(true)
                }
              }}
              className="btn btn-primary mx-2 mt-7"
            >
              Live
            </button>}
          </div>
        </div>

        {/* {PremissionChecker(user, "rota_shift.update") &&
        PremissionChecker(user, "rota_shift.create") ? (
          <div className="col-md-2 mt-9">
            <label></label>
            <Switcher
              onChange={(e) => setCopyUpdate(e)}
              checkedChildren="Copy"
              unCheckedChildren="Move"
            />
          </div>
        ) : (
          ""
        )} */}
        <div
          className="text-right"
          style={{ display: "flex",flexWrap:"wrap",justifyContent:"end" }}
        >
          
          {copyOflineLoading ? (
            <div
            className="mt-7"
              style={{
                display: "flex",
                justifyContent: "center",
                width: "150px",
              }}
            >
              <Spinner animation="border" />
            </div>
          ) : (
            updateOflineShift.length>0 || copyDataForapi.length>0 ?
            <button
              // disabled={updateOflineShift.length>0 || copyDataForapi.length>0 ?false :true}
              style={{ width: "150px" }}
              onClick={HandleOfilineShifts}
              className="btn btn-primary  mt-7"
            >
              Save
            </button> :''
          )}
         
         {!draftButtonDisable && <button
              // disabled={draftButtonDisable}
              style={{ width: "150px" }}
              onClick={()=>{
                  setdeleteDraftModal(true)
              }}
              className="btn btn-danger ml-2 mt-7"
            >
              Delete All Draft
            </button>}

          {PremissionChecker(user, "rota_shift.delete") ? (
            <button
              style={{ width: "150px" }}
              onClick={deleteCurrentShifts}
              className="btn btn-danger mx-2  mt-7"
              disabled={Oflinemode}
            >
              Delete Shifts
            </button>
          ) : null}
            
          {/* {PremissionChecker(user, "rota_shift.create") ? (
            <button
              style={{ width: "150px" }}
              onClick={() => {
                setDraft(true);
                setHideShow(true);
                setIsDrawerOpen(true);
              }}
              disabled={Oflinemode}

              className="btn btn-primary mx-2  mt-7"
            >
              Add shift
            </button>
          ) : (
            ""
          )} */}
          <button
            style={{ width: "170px" }}
            onClick={publishCurrentShifts}
            className="btn btn-primary  mt-7 mx-2"
            disabled={Oflinemode}

          >
            Publish
          </button>
          {/* <button
            style={{ width: "150px", marginLeft: 5 }}
            onClick={() => setSettingmodal(true)}
            className="btn btn-primary  mt-7"
          >
            Setting
          </button> */}
             <a
             style={{marginTop:"25px"}}
            className="btn btn-icon btn-light btn-hover-primary btn-sm mx-3"
            onClick={() => setSettingmodal(true)}
          >
            <span className="svg-icon svg-icon-md svg-icon-primary">
              <SVG
               title="Settings"
                src={toAbsoluteUrl("/media/svg/icons/General/Settings-2.svg")}
              />
            </span>
          </a>
        </div>
      </div>

      {isLoading ? (
        <div>
          <Spin tip="Loading" size="large">
            <div className="content" />
          </Spin>
        </div>
      ) : (
        <div style={{ width: "100%", height: "83vh" }}>
          <Eventcalendar
            // height={'100%'}
            width={"100%"}
            theme={"material"}
            renderDay={renderDay}
            // dragToCreate={false}
            // clickToCreate={false}
            // dragToResize={false}
            // selectMultipleEvents={false}
            onPageChange={(e, w) => {
              setAbleStartDate(e.firstDay);
              setAbleEndDate(e.lastDay);
             
              handleFetchData(e.firstDay,e.lastDay)

              const givenDate = new Date(e.lastDay);
              givenDate.setDate(givenDate.getDate() - 1);

              const formattedDay2 = givenDate.getDate() < 10
                ? `0${givenDate.getDate()}`
                : givenDate.getDate();

              const formattedMonth3 = (givenDate.getMonth() + 1) < 10
                ? `0${givenDate.getMonth() + 1}`
                : givenDate.getMonth() + 1;

              const formattedYear2 = givenDate.getFullYear();

              const formattedEnd = `${formattedYear2}-${formattedMonth3}-${formattedDay2}`;


              const givenDate2 = new Date(e.firstDay);
              givenDate2.setDate(givenDate2.getDate());

              const formattedDayStart = givenDate2.getDate() < 10
                ? `0${givenDate2.getDate()}`
                : givenDate2.getDate();

              const formattedMonthStart = (givenDate2.getMonth() + 1) < 10
                ? `0${givenDate2.getMonth() + 1}`
                : givenDate2.getMonth() + 1;

              const formattedYearStart = givenDate2.getFullYear();

              const formattedStart = `${formattedYearStart}-${formattedMonthStart}-${formattedDayStart}`;

              const chekerTodayDateincl = isBetweenStartAndEnd(formattedStart, formattedEnd)


              const givenDate3 = new Date();
              givenDate3.setDate(givenDate3.getDate() + 1);

              const curenters = givenDate3.getDate() < 10
                ? `0${givenDate3.getDate()}`
                : givenDate3.getDate();

              const currentmonther = (givenDate3.getMonth() + 1) < 10
                ? `0${givenDate3.getMonth() + 1}`
                : givenDate3.getMonth() + 1;

              const cunteyear = givenDate3.getFullYear();

              const formattedTodayDate = `${cunteyear}-${currentmonther}-${curenters}`;
             
              setNewStartDate(chekerTodayDateincl ? formattedTodayDate : formattedStart);
              setNewEndDate(formattedEnd);

            }}
            calendarHeight={200}
            themeVariant={theme}
            view={{
              timeline: {
                type: type,
                eventList: true,
              },
            }}
            onCellClick={(e) => onClickCell(e, dataSearch)}
            data={eventList}
            onEventCreateFailed={onEventCreateFailed}
            dragToMove
            onEventDragStart={(e) => {
              if (rota?.is_draft == false) {
                moveAllShiftsToDraftOnlyForCopy()
              }
              console.log(e, "sth discription likh dena koi");
              setCatchStartEvent(e);
            }}
            onEventDragEnd={(e) => {
              console.log(catchStartEvent);
              console.log(e);
              setCatchEndEvent(e.resource);
              if (rota?.is_draft == false) {
              //   moveAllShiftsToDraftOnlyForCopy()
              //     .then((success) => {
              //       if (success) {
                     
              // if (isCopyPressed) {
              //   handleDrage(e.event);
              //   setIsCopyPressed(false);
              //   setIsUpdatePressed(false);
              // } else {
              //   if (PremissionChecker(user, "rota_shift.update")) {
              //     if (e.event.isRe) {
              //       setUpdateData(e.event);
              //       setReCureEditModal(true);
              //       // handleMove(e.event);
              //       setIsCopyPressed(false);
              //       setIsUpdatePressed(false);
              //     } else {
              //       handleMoveForSingle(e.event,true);
              //       setIsCopyPressed(false);
              //       setIsUpdatePressed(false);
              //     }
              //   } else {
              //     toast.error("You do not have permission for this action");
              //     getRotaCalendar();
              //   }
              // }
              //       } else {
              //       }
              //     })
              //     .catch((error) => {
              //     });
              }else{

                if (isCopyPressed) {
                  handleDrage(e.event);
                  setIsCopyPressed(false);
                  setIsUpdatePressed(false);
                } else {
                  if (PremissionChecker(user, "rota_shift.update")) {
                    if (e.event.isRe) {
                      setUpdateData(e.event);
                      setReCureEditModal(true);
                      // handleMove(e.event);
                      setIsCopyPressed(false);
                      setIsUpdatePressed(false);
                    } else {
                      handleMoveForSingle(e.event,false);
                      setIsCopyPressed(false);
                      setIsUpdatePressed(false);
                    }
                  } else {
                    toast.error("You do not have permission for this action");
                    getRotaCalendar();
                  }
                }
              }

            }}
            eventDelete={true}
            tep={2}
            renderScheduleEvent={(eventdata) => (
              <div
                className={
                  eventdata?.original?.user_on_leave
                    ? `holiy givingopecity ${eventdata?.original?.is_overlapped && 'makingHighlight'}`
                    : eventdata?.original?.is_overlapped ? 'makingHighlight holiy':"holiy"
                }
              >

                {/* <button
                  onClick={() => {
                    // setEditDrawerModal(false)
                    alert('rthis')
                  }}
                  type="button" className="btn btn-info">Delete</button> */}
                <MdDeleteOutline
                  // disabled={Oflinemode}
                  color={
                    eventdata.color == "#FF0000" &&
                      eventdata.original.draft != "1"
                      ? "white"
                      : "red"
                  }
                  onClick={() => {
          
                    if (!Oflinemode) {
                   
                        if (eventdata?.original?.isRe) {
                          setMyselectedShift(eventdata?.original?.id);
                          setReCureDeleteModal(true);
                        } else {
                          setMyselectedShift(eventdata?.original?.id);
                          setDeleteConfirmation(true);
                        }
                     
                    
                    }
                  }}
                  style={{
                    margin: 0,
                    position: "absolute",
                    right: 10,
                    fontSize: "2rem",
                    top: "10px",
                  }}
                />
                <div
                  onClick={() => {
                    if (!Oflinemode) {
                      onEventClick(eventdata.original);
                    }
                  }}
                  style={
                    eventdata?.original.draft == "1"
                      ? { backgroundColor: "#fff", border: "1px solid red" }
                      : {
                        backgroundColor:
                          eventdata.color[0] != "#"
                            ? "black"
                            : eventdata.color,
                      }
                  }
                  className="event-card"
                >
                  <p
                    style={
                      eventdata?.original.draft == "1"
                        ? { color: "black", margin: 0 }
                        : { color: "#fff", margin: 0 }
                    }
                  >
                    {" "}
                    {
                      eventdata.original.rota_setting !=null ?
                      
                      (
                        eventdata.original.rota_setting?.full_day==1 ?
                        `${removeSeconds(eventdata.original?.rota_setting?.start_time)}-No End`:
                        `${removeSeconds(eventdata.original?.rota_setting?.start_time)}-${removeSeconds(eventdata.original?.rota_setting?.end_time)}`

                      )
                    
                      :
                      eventdata.original?.allDay 
                      ? `${removeSeconds(eventdata?.original?.start_time)}-No End`
                      : `${removeSeconds(eventdata?.start)}-${removeSeconds(eventdata.end)}`
                    }
                    
                    {/* {eventdata?.original?.user_on_leave ? "(On Holiday)" : ""} */}
                  </p>

                  <strong
                    style={
                      eventdata?.original.draft == "1"
                        ? { color: "black" }
                        : { color: "#fff" }
                    }
                  >
                    {/* {eventdata.title.slice(0, 15)} */}
                    {
                      eventdata.original.rota_setting ? eventdata.original.rota_setting.title : eventdata.title.slice(0, 15)
                    }
                  </strong>
                  <div
                    className={
                      eventdata?.original.draft == "1"
                        ? "borderClasBlack"
                        : "borderClassWhite"
                    }
                    style={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "space-between",
                      marginTop: "5px",
                      paddingTop: "10px",
                    }}
                  >
                    {PremissionChecker(user, "rota_shift.create") ? (
                      <AiOutlineCopy
                        className={
                          eventdata?.original.draft == "1"
                            ? "colorITBlack"
                            : "colorItWhite"
                        }
                        onMouseDown={() => {
                          setIsUpdatePressed(false);
                          setIsCopyPressed(true);
                        }}
                        style={{ fontSize: "20px", marginLeft: "3px" }}
                      />
                    ) : (
                      ""
                    )}
                    {!eventdata.original.hideTime ? (
                      !!eventdata.original.offline && <MdOutlineDrafts
                        className={
                          eventdata?.original.draft == "1"
                            ? "colorITBlack"
                            : "colorItWhite"
                        }
                        style={{ fontSize: "20px" }}
                      />
                    ) : (
                      <>
                        <FiClock
                          className={
                            eventdata?.original.draft == "1"
                              ? "colorITBlack"
                              : "colorItWhite"
                          }
                          style={{ fontSize: "20px" }}
                        />
                        {!!eventdata.original.offline && <MdOutlineDrafts
                          className={
                            eventdata?.original.draft == "1"
                              ? "colorITBlack mx-2"
                              : "colorItWhite mx-2"
                          }
                          style={{ fontSize: "20px" }}
                        />}
                      </>

                    )}

                    {PremissionChecker(user, "rota_shift.update") ? (
                      <IoMove
                        className={
                          eventdata?.original.draft == "1"
                            ? "colorITBlack"
                            : "colorItWhite"
                        }
                        onMouseDown={() => {
                          setIsCopyPressed(false);
                          setIsUpdatePressed(true);
                        }}
                        style={{ fontSize: "20px", marginLeft: "3px" }}
                      />
                    ) : (
                      ""
                    )}
                  </div>
                  {/* <strong>{eventdata.draft}</strong> */}
                </div>
              </div>
            )}
            renderResource={(resource, index) => (
              <div
                className="mt-9"
                onClick={() => {
                  setProfileUser(resource);
                  setProfileDrawer(true);
                }}
              >
                <div className="d-flex">
                  <Avatar
                    style={{ backgroundColor: `#${resource?.color}` }}
                    alt={resource?.name?.toUpperCase()}
                    src="#"
                  />
                  <span className="mx-1 mt-3">{resource.name}</span>
                </div>
              </div>
              // <Popover
              //   placement={"right"}
              //   content={
              //     <>
              //       <b>Name</b>
              //       <div>
              //         <p style={{ margin: 0 }}>{resource.name}</p>
              //       </div>
              //       <div>
              //         <b>Work Pattern</b>
              //       </div>
              //       <div>
              //         <p style={{ margin: 0 }}>
              //           {resource.work.monday == 1 ? 'Monday' : ''}{resource.work.tuesday == 1 ? ',Tuesday' : ''}{resource.work.wednesday == 1 ? ',Wednesday' : ''}{resource.work.thursday == 1 ? ',Thursday' : ''}{resource.work.friday == 1 ? ',Friday' : ''}{resource.work.saturday == 1 ? ',Saturday' : ''}{resource.work.sunday == 1 ? ',Sunday' : ''}
              //         </p>
              //       </div>
              //       <b>Working Hours:{resource.work.total_weekly_working_hours}</b>
              //     </>
              //   }
              //   title="Info"
              //   trigger="click"
              // >
              //   <div className="mt-9">
              //     <div className="d-flex">
              //       <Avatar
              //         style={{ backgroundColor: `#${resource?.color}` }}
              //         alt={resource?.name?.toUpperCase()}
              //         src="#"
              //       />
              //       <span className="mx-1 mt-3">{resource.name}</span>
              //     </div>
              //   </div>
              // </Popover>
            )}
            // onEventClick={onEventClick}
            // onCellClick={(args)=>console.log(args.)}
            resources={dataSearch}
            onMonthChange={(event) => console.log(event)}
            invalidateEvent="strict"
            invalid={invalid}
            colors={holidaysColor}
          />
        </div>
      )}

      <Drawer
        className="addDrawer"
        // title={currentDate}
        width={450}
        onClose={closeDrawer}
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
        {addLoading ? (
          <div>
            <Spin tip="Loading" size="large">
              <div className="content" />
            </Spin>
          </div>
        ) : (
          <>
            <div className="" ref={scrollRef}></div>
            <div className="d-flex align-items-center col-md-12">
              {/* <FormControlLabel
                value="start"
                control={
                  <Switch
                    checked={hideShow}
                    onChange={(check) => {
                      setHideShow(check.target.checked);
                    }}
                    color="primary"
                  />
                }
                label="Show Time"
                labelPlacement="start"
              /> */}
            </div>
            <MuiPickersUtilsProvider utils={DateFnsUtils}>
              <div className="row d-flex justify-content-around m-3">
                <div className="d-flex align-items-center col-md-8">
                  <RsuitePicker
                    disabledDate={beforeToday()}
                    value={[startDate, endDate]}
                    onChange={handlePickerChange}
                    defaultValue={[startDate, endDate]}
                    format="dd-MM-yyyy"
                  />
                </div>
                <div className="d-flex align-items-center col-md-4">
                  <FormControlLabel
                    value="start"
                    control={
                      <Switch
                        checked={isfullDay}
                        onChange={(check) => {
                          console.log("Checking", check.target.checked);
                          setIsFullday(check.target.checked);
                        }}
                        color="primary"
                      />
                    }
                    label="No End"
                    labelPlacement="start"
                  />
                </div>
              </div>
              <div className="row d-flex justify-content-around m-3 mt-5">
                <div className="col-md-5">
                  {/* <KeyboardTimePicker
                    // disabled={isfullDay}
                    margin="normal"
                    id="start-time-picker"
                    label="Start Time"
                    value={startTime}
                    onChange={(date) => onChangeStartTime(date)}
                    KeyboardButtonProps={{
                      "aria-label": "change time",
                    }}
                  /> */}
                  <div>
                    <lable>Start Time</lable>
                  </div>
                  <div>
                    <Select
                      onMenuOpen={onMenuOpen}
                      className="MyDropdown"
                      classNamePrefix="MyDropdown"
                      // defaultValue="lucy"
                      style={{ width: 120 }}
                      onChange={(e) => onChangeStartTime(e)}
                      options={timeArray}
                      value={startTime}
                    />
                  </div>
                </div>
                <div className="col-md-5">
                  {/* <KeyboardTimePicker
                    margin="normal"
                    disabled={isfullDay}
                    id="end-time-picker"
                    label="End Time"
                    value={endTime}
                    onChange={(date) => onChangeEndTime(date)}
                    KeyboardButtonProps={{
                      "aria-label": "change time",
                    }}
                  /> */}
                  <div>
                    <lable>End Time</lable>
                  </div>
                  <div>
                    <Select
                      onMenuOpen={onMenuOpen}
                      className="MyDropdown"
                      classNamePrefix="MyDropdown"
                      isDisabled={isfullDay}
                      style={{ width: 120 }}
                      onChange={(e) => onChangeEndTime(e)}
                      options={timeArray}
                      value={endTime}
                    />
                  </div>
                  {console.log(startTime, "myStartTime")}
                  {console.log(endTime, "myStartTime")}
                </div>
                <div className="d-flex align-items-center col-md-2">
                  {/* <b>{getHourseToString().toLocaleUpperCase()}</b> */}
                  <b>
                    {calculateHours(
                      startTime?.value,
                      endTime == undefined ? "18:00:00" : endTime?.value
                    )}{" "}
                    HOURS
                  </b>
                </div>
              </div>

              <div className="row d-flex justify-content-around m-3 mt-5">
                <div className="col-md-12">
                  <label>
                    Title
                    <span className="text-danger">*</span>
                  </label>
                  <Select
                    defaultValue={selectedOption}
                    onChange={handleTiming}
                    options={titlesArry}
                    value={valueOfTitle}
                  />
                </div>
                {showTextBox && (
                  <div className="col-md-12">
                    <label className="mt-2">
                      Enter Title <span className="text-danger">*</span>
                    </label>
                    <textarea
                      //  value={selectedOption}
                      onChange={(e) => setTitle(e.target.value)}
                      rows={4}
                      value={title}
                      className="form-control"
                      placeholder="Shift title"
                    />
                  </div>
                )}
              </div>
              <div className="row d-flex justify-content-around m-3 mt-5">
                <div className="col-md-12">
                  <label>
                    Users <span className="text-danger">*</span>
                  </label>

                  <AntSelect {...selectProps} />
                </div>
              </div>

              <div>
                <div className="row d-flex justify-content-around m-3 mt-5">
                  <div className="col-md-12">
                    <label>Shift Color</label>
                    <Select
                      defaultValue={defaultColor || ""}
                      value={defaultColor || ""}
                      onChange={(e) => {
                        setDefaultColor(e);
                        setColor(e.value);
                      }}
                      options={colorOptions}
                      components={{
                        Option: CustomOption,
                        SingleValue: CustomValue,
                      }}
                      formatOptionLabel={formatOptionLabel}
                    />
                  </div>
                </div>
                <div className="row d-flex justify-content-around m-3 mt-5">
                  <div className="col-md-12">
                    <label>Repeat</label>
                    <Select
                      // defaultValue={{ label: "Never", value: "never" }}
                      onChange={handleRepeat}
                      options={repeatoptions}
                      value={repeatValue}
                    />
                  </div>
                </div>
                {repeat == "never" ? (
                  ""
                ) : (
                  <div className="row d-flex justify-content-around m-3 mt-5">
                    <div className="col-md-12">
                      <label>End Repeat</label>
                      <Select
                        defaultValue={{ label: "Never", value: "never" }}
                        value={endRepeatValue}
                        onChange={(e) => {
                          setEndRepeatValue(e);
                          if (e.value == "never") {
                            getNext7Years();
                            setEndRepeatDate("");
                            setEndRepeat(false);
                          } else {
                            setEndRepeat(true);
                          }
                        }}
                        options={[
                          { label: "Never", value: "never" },
                          { label: "Select Date", value: "date" },
                        ]}
                      />
                    </div>
                  </div>
                )}
                {endRepeat ? (
                  <div className="row d-flex justify-content-around m-3 mt-5">
                    <div className="col-md-12">
                      <label>End Repeat Date</label>
                      <div>
                        <DatePicker
                          format={'MM-DD-YYYY'}
                          disabledDate={disabledDate}
                          style={{ width: "100%" }}
                          onChange={(dd, fD) => setEndRepeatDate(fD)}
                          defaultValue={endRepeatDate ? dayjs(endRepeatDate, 'MM-DD-YYYY') : ''}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  ""
                )}
              </div>
              <div className="row d-flex justify-content-around m-3 mt-5">
                <div className="d-flex align-items-center col-md-4">
                  <FormControlLabel
                    value="start"
                    control={
                      <Switch
                        checked={isGeoFence}
                        onChange={(check) => {
                          console.log("Checking", check.target.checked);
                          setIsGeoFence(check.target.checked);
                        }}
                        color="primary"
                      />
                    }
                    label="Geo Fence"
                    labelPlacement="start"
                  />
                </div>

                <div className="d-flex align-items-center col-md-4">
                  <FormControlLabel
                    value="start"
                    control={
                      <Switch
                        color="primary"
                        checked={draft}
                        onChange={(check) => {
                          console.log("Checking", check.target.checked);
                          setDraft(check.target.checked);
                        }}
                      />
                    }
                    label="Draft"
                    labelPlacement="start"
                  />
                </div>
              </div>
              {isGeoFence && (
                <div className="m-3 mt-5 ml-3">
                  <label className="ml-3">
                    Location <span className="text-danger">*</span>
                  </label>
                  <div className="d-flex align-items-center col-md-12">
                    <GooglePlacesAutocomplete
                      apiKey={api_key}
                      selectProps={{
                        renderSuggestions: () => {
                          return (
                            <div>
                              <label>Current location</label>
                            </div>
                          );
                        },
                        address,
                        onChange: handleSelect,
                        styles: {
                          input: (provided) => ({
                            ...provided,
                            color: "blue",
                            width: 300,
                          }),
                          option: (provided) => ({
                            ...provided,
                            color: "blue",
                          }),
                          singleValue: (provided) => ({
                            ...provided,
                            color: "blue",
                          }),
                        },
                      }}
                    />
                  </div>

                  {locError && <span className="text-danger">{locError}</span>}
                </div>
              )}
              <div className="row d-flex justify-content-around m-3 mt-5">
                <Button onClick={() => {
                      if (rota?.is_draft == false) {
                        moveAllShiftsToDraftOnly()
                          .then((success) => {
                            if (success) {
                              CheckerEvent(true)
                            } else {
                            }
                          })
                          .catch((error) => {
                          });
                      }else{
                        CheckerEvent(true)
                      }
                  }} type="primary" success>
                  Save
                </Button>
                {PremissionChecker(user, "rota_shift_template.create") ? (
                  <Button onClick={() => saveTemplate()} type="dashed" success>
                    Save as Template
                  </Button>
                ) : (
                  ""
                )}

                <Button onClick={closeDrawer} type="link" danger>
                  Cancel
                </Button>
              </div>

              <Divider />
              <div className="text-center pt-4">
                <b>
                  <h3>Templates</h3>
                </b>
                {PremissionChecker(user, "rota_shift_template.list") ? (
                  <div>
                    {templates?.map((shift) => (
                      <div
                        onClick={() => onTemplateShiftClick(shift)}
                        className="mt-2"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <Card
                          className={
                            selectedTemplate == shift.id
                              ? "templateCard myselectedTemp"
                              : "templateCard"
                          }
                          size="small"
                          title={<h6>{shift.title}</h6>}
                          extra={
                            <>
                              <div className="d-flex">
                                <div
                                  style={{
                                    height: "20px",
                                    width: "20px",
                                    marginTop: "6px",
                                    marginRight: "10px",
                                    borderRadius: "100%",
                                    backgroundColor: shift.color,
                                  }}
                                ></div>
                                {PremissionChecker(
                                  user,
                                  "rota_shift_template.delete"
                                ) ? (
                                  <a
                                    onClick={() => {
                                      setTemplateId(shift.id);
                                      setdeleteModal(true);
                                    }}
                                    className="btn btn-icon btn-light btn-hover-danger btn-sm"
                                  >
                                    <span className="svg-icon svg-icon-md svg-icon-danger">
                                      <SVG
                                        src={toAbsoluteUrl(
                                          "/media/svg/icons/General/Trash.svg"
                                        )}
                                      />
                                    </span>
                                  </a>
                                ) : (
                                  ""
                                )}
                              </div>
                            </>
                          }
                          style={{ width: 300 }}
                        >
                          <div className="row">
                            <div className="col-md-6">
                              <span>
                                <b>All Day</b>
                              </span>
                              <span className="mx-2">
                                {shift.full_day ? (
                                  <CheckOutlined
                                    style={{
                                      position: "relative",
                                      color: "green",
                                      bottom: "3px",
                                    }}
                                  />
                                ) : (
                                  <CloseOutlined
                                    style={{
                                      position: "relative",
                                      color: "red",
                                      bottom: "3px",
                                    }}
                                  />
                                )}
                              </span>
                            </div>
                            <div className="col-md-6">
                              <span>
                                <b>Geo Fence</b>
                              </span>
                              <span className="mx-2">
                                {shift.geo_fence ? (
                                  <CheckOutlined
                                    style={{
                                      position: "relative",
                                      color: "green",
                                      bottom: "3px",
                                    }}
                                  />
                                ) : (
                                  <CloseOutlined
                                    style={{
                                      position: "relative",
                                      color: "red",
                                      bottom: "3px",
                                    }}
                                  />
                                )}
                              </span>
                            </div>
                            <div className="col-md-6">
                              <span>
                                <b>Start Date</b>
                              </span>
                              <span className="mx-2">{shift.start_date}</span>
                            </div>
                            <div className="col-md-6">
                              <span>
                                <b>End Date</b>
                              </span>
                              <span className="mx-2">{shift.end_date}</span>
                            </div>
                            <div className="col-md-6">
                              <span>
                                <b>Start Time</b>
                              </span>
                              <span className="mx-2">{removeSeconds(shift.start_time)}</span>
                            </div>
                            <div className="col-md-6">
                              <span>
                                <b>End Time</b>
                              </span>
                              <span className="mx-2">{removeSeconds(shift.end_time)}</span>
                            </div>
                            <div className="col-md-12">
                              <hr />
                              <h6>Users</h6>
                              <div
                                style={{
                                  height: "4px",
                                  background: "black",
                                  width: "20px",
                                }}
                              ></div>
                            </div>
                            {shift.users.map((user) => (
                              <div className="col-md-6 mt-4">
                                <div className="d-flex">
                                  <Avatar
                                    style={{
                                      backgroundColor: `#${user.color}`,
                                      width: 30,
                                      height: 30,
                                    }}
                                    alt={user?.username?.toUpperCase()}
                                    src="#"
                                  />
                                  <span className="mx-2 mt-1">
                                    {user.username}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </Card>
                      </div>
                    ))}
                  </div>
                ) : (
                  <h4>Do Not Have Permission</h4>
                )}
              </div>
            </MuiPickersUtilsProvider>
          </>
        )}
      </Drawer>

      {/* edit drawer majburi wala drawer */}

      <EditDrawer
       mainLoading={movingDraftLoading}
       moveAllShiftsToDraftOnly={moveAllShiftsToDraftOnly}
       isDraft={rota?.is_draft}
        allUsers={usersList}
        defUser={defaultUser}
        defColor={defaultColor}
        drawerVisible={editDrawerModal}
        hideDrawer={() => {
          setDefaultColor(null);
          setEditDrawerModal(false);
        }}
        object={selectedObject}
        reload={getRotaCalendar}
        rotaId={rotaId}
        rotaPlannerDraft={rotaPlannerDraft}
      />
      <UserProfileDrawer
        drawerVisible={profileDrawer}
        user={profileUser}
        hideDrawer={() => setProfileDrawer(false)}
      />

      <ConfirmModal
        title={
          "This User is on Leave Today Do you want to create shift anyway?"
        }
        btnText={"Create Anyway"}
        modelTitle={"Shift Confirmation"}
        modalVisible={confirmModal}
        hideModal={() => setConfirmModal(false)}
        onClickAnyWay={saveEvent}
      />
      <ConfirmModal
        title={`Are you sure you want to publish this?`}
        btnText={"Publish"}
        loading={singlePublishLoading}
        modelTitle={"Publish"}
        modalVisible={confirmPublishModal}
        hideModal={() => setConfirmPublishModal(false)}
        onClickAnyWay={publishDay}
      />
      <ConfirmModal
        title={`Are you sure you want to send notification?`}
        btnText={"Send"}
        loading={singlePublishLoading}
        modelTitle={"Send Notification"}
        modalVisible={notificationModal}
        hideModal={() => setNotificationModal(false)}
        onClickAnyWay={publishDay}
      />
      <ConfirmModal
        title={`Are you sure you want to delete this?`}
        btnText={"Delete"}
        loading={singleDeleteLoading}
        mainLoading={movingDraftLoading}
        modelTitle={"Delete"}
        modalVisible={confirmdeleteModal}
        hideModal={() => setConfirmDeleteModal(false)}
        onClickAnyWay={()=>{
          if (rota?.is_draft == false) {
            moveAllShiftsToDraftOnly()
              .then((success) => {
                if (success) {
                  deleteDay(true)
                } else {
                }
              })
              .catch((error) => {
              });
          }else{
            deleteDay(true)
          }
          }
        }
      />
      <ConfirmModal
        title={`Are you sure you want to move shifts to draft?`}
        btnText={"Yes"}
        loading={moveDraftModalLoading}
        modelTitle={"Move Shifts To Draft"}
        modalVisible={moveDraftModal}
        hideModal={() => setMoveDraftModal(false)}
        onClickAnyWay={moveAllShiftsToDraft}
      />
      <ConfirmModal
        title={`Are you sure you want to move shifts to live?`}
        btnText={"Yes"}
        loading={moveDraftToLiveModalLoading}
        modelTitle={"Move Shifts To Live"}
        modalVisible={moveDraftToLiveModal}
        hideModal={() => setMoveDraftToLiveModal(false)}
        onClickAnyWay={moveToLive}
      />
      <ConfirmModal
        title={`Are you sure you want to move to the live rota?`}
        btnText={"Yes"}
        loading={revertModalLoading}
        modelTitle={"Move To Live Rota"}
        modalVisible={revertModal}
        hideModal={() => setRevertModal(false)}
        onClickAnyWay={revertRota}
      />

      <Modal
        className="pikkerModal"
        title="Select Start and End Date"
        open={pikerModal}
        onCancel={handleCancel}
        onOk={handleOk}
        cancelButtonProps={{ style: { display: "none" } }}
        okButtonProps={{ style: { backgroundColor: "#151515" } }}
      ></Modal>

      <DeleteModal
        HideModal={() => setdeleteModal(false)}
        visible={deleteModal}
        // id={SelectedId}
        method="DELETE"
        reload={() => getTemplates()}
        url={`${baseUrl}/mgmt/rota-shift-templates/${templateId}`}
      />
       <DeleteDraftModal
        HideModal={() => setdeleteDraftModal(false)}
        visible={deleteDraftModal}
        // id={SelectedId}
        mainLoading={movingDraftLoading}
        isDraft={rota?.is_draft}
        moveAllShiftsToDraftOnly={moveAllShiftsToDraftOnly}
        isIMove={Oflinemode}
        method="DELETE"
        reload={() => getRotaCalendar()}
        url1={ `${baseUrl}/mgmt/rota/${rotaId}/delete-all-draft-shifts`}
        url2={`${baseUrl}/mgmt/rota/${rotaId}/delete-all-draft-draft-shifts`}
      />
      <DeleteShift
        HideModal={() => setDeleteShiftModal(false)}
        visible={deleteShiftModal}
        shifts={deleteShifts}
        start_date={newStartDate}
        end_date={newEndDate}
        reload={() => getRotaCalendar()}
        url={rotaPlannerDraft ? `${baseUrl}/mgmt/custom-destroy-draft-rota/${rotaId}/shifts` : `${baseUrl}/mgmt/custom-destroy-rota-shifts`}
      />
      <DeleteShift
        HideModal={() => setPublishShiftModal(false)}
        visible={publishShiftModal}
        shifts={publishShiftArray}
        msg={"Are you sure you want to publish this?"}
        title="Publish"
        start_date={newStartDate}
        end_date={newEndDate}
        button="Publish"
        users={usersList}
        reload={() => getRotaCalendar()}
        url={rotaPlannerDraft ? `${baseUrl}/mgmt/custom-publish-draft-rota/${rotaId}/shifts` : `${baseUrl}/mgmt/custom-publish-rota/${rotaId}/shifts`}
      />
      <CustomModal open={custom} close={() => setCustom(false)} />
      <UpdateRecureModal
        singleUpdate={handleMove}
        updateOpen={reCureEditModal}
        updateClose={() => setReCureEditModal(false)}
      />
      <DeleteRecureModal
        mainLoading={movingDraftLoading}
        muLoading={addLoading}
        futureDelete={()=>{
          if (rota?.is_draft == false) {
            moveAllShiftsToDraftOnly()
              .then((success) => {
                if (success) {
                  removeFutureShift(true)
                } else {
                }
              })
              .catch((error) => {
              });
          }else{
            removeFutureShift(true)
          }
        }}
        singleDelete={()=>{
          if (rota?.is_draft == false) {
            moveAllShiftsToDraftOnly()
              .then((success) => {
                if (success) {
                  removeEvent(true)
                } else {
                }
              })
              .catch((error) => {
              });
          }else{
            removeEvent(true)
          }

        }}
        open={reCureDeleteModal}
        close={() => setReCureDeleteModal(false)}
      />


<OverlapModal
        muLoading={overLapModalLoading}
        singleDelete={deleteOverlapShifts}
        open={overLapModal}
        close={() => setOverLapModal(false)}
      />

      <DeleteShift2
       mainLoading={movingDraftLoading}
       muLoading={addLoading}
        handleDelete={()=>{
          if (rota?.is_draft == false) {
            moveAllShiftsToDraftOnly()
              .then((success) => {
                if (success) {
                  removeEvent(true)
                } else {
                }
              })
              .catch((error) => {
              });
          }else{
            removeEvent(true)
          }

        }
        }
        open={deleteConfirmation}
        close={() => setDeleteConfirmation(false)}
      />
     
      <SettingModal
        open={settingmodal}
        rotaId={rotaId}
        onHide={() => {
          setSettingmodal(false)
        }}
        reload={() => myReloader()}
      // onOk={() => formik.handleSubmit()}
      // reload={getRotaGroups}
      />
    </div>
  
  );
}

export default RotaCalendarMobi;
