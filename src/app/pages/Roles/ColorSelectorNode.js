// import { Avatar } from '@mui/material';
// import { AvatarGroup } from '@mui/material';
import { List, Popover, Space, Typography } from 'antd';
import React, { memo, useEffect, useState } from 'react';
import { Handle, MarkerType, Position } from 'reactflow';
import { BsFillArrowLeftCircleFill } from "react-icons/bs";
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import { FaUserCheck } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import {useHistory } from "react-router-dom";
import AvatarGroup from '@material-ui/lab/AvatarGroup';
import Avatar from '@material-ui/core/Avatar';
import { Modal, Spinner } from 'react-bootstrap';
import AddRole from './AddRole';
import { baseUrl } from '../../../services/config';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import DeleteModal from '../../components/DeleteModal/DeleteModal';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import { Checkbox, Divider } from "antd";
import { PremissionChecker } from "../../../services/PremissionChecker";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useSelector } from "react-redux";
import { FaList } from "react-icons/fa";
import AssignRotaAndHoliday from '../../components/AssignRotaAndHoliday/AssignRotaAndHoliday';
export default memo(({ data, isConnectable }) => {
  const user = useSelector((state) => state.user.user);
  const {allPermissions} = useSelector((state) => state.permissions);
  const {holidayGroups} = useSelector((state) => state.holidayGroups);
  const {rotaGroups} = useSelector((state) => state.rotaGroups);
  function a11yProps(index) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }

  function TabPanel(props) {
    const { children, value, index, ...other } = props;


    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && (
          <div className="row">
            {children}
          </div>
        )}
      </div>
    );
  }
  const history = useHistory();

  const [editModal, seteditModal] = useState(false);
  const [addModal, setaddModal] = useState(false);
  const [selectedObj, setSelectedObj] = useState({});
  const [isLoading, setisLoading] = useState(false);
  const [deleteModal, setdeleteModal] = useState(false);
  const [SelectedId, setSelectedId] = useState("");
  const [selectedPermissionModal, setSelectedPermissionModal] = useState({});
  const [recusiveLoading,setRecursiveLoading]=useState(false)
  const [attachModal, setattachModal] = useState(false);
  const [loading, setloading] = useState(false);
  const [allHoliGroups, setAllHoliGroups] = useState([]);
  const [allRotaGroups, setAllRotaGroups] = useState([]);
  const [myRoleIndexArray, setMyRoleIndexArray] = useState([]);
  const [list, setList] = useState([]);
  const [buttonOneLoading, setButtonOneLoading] = useState(false);
  const [buttonTwoLoading, setButtonTwoLoading] = useState(false);
  const [value, setValue] = React.useState(0);
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [defHoliGroups, setDefHoliGroups] = useState([]);
  const [defRotaGroups, setDefRotaGroups] = useState([]);
  const [firstTimeGetPermission,setFirstTimeGetPermission]=useState(false)
useEffect(() => {
setList(allPermissions)
}, [allPermissions])

useEffect(() => {
  setAllHoliGroups(holidayGroups)
  setAllRotaGroups(rotaGroups)
  }, [holidayGroups,rotaGroups])
  

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const authtoken = localStorage.getItem("userToken");
  const [error, setError] = useState(null);
         const users = [
        {
          color: "orange",
          username: "Alice"
        },
        {
          color: "yellow",
          username: "Bob"
        },
        {
          color: "purple",
          username: "Charlie"
        },
        {
          color: "yellow",
          username: "Diana"
        },
        {
          color: "purple",
          username: "Eve"
        },
        {
          color: "orange",
          username: "Frank"
        }
      ];
      console.log(data)
      const dispatch = useDispatch();

       function getRandomLightColor() {
        // Generate random values for red, green, and blue in the range of 128-255
        const r = Math.floor(Math.random() * 128) + 128;
        const g = Math.floor(Math.random() * 128) + 128;
        const b = Math.floor(Math.random() * 128) + 128;
        
        // Convert the RGB values to a hexadecimal color code
        const color = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
        
        return color;
      }
        const getRoles = async () => {
      setloading(true);
          await fetch(`${baseUrl}/mgmt/roles-with-positions`, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${authtoken}`,
            },
          })
            .then((res) => res.json())
            .then((data) => {
      setloading(true);
              if (data.metadata) {
                if (data.metadata.success) {
                  dispatch({
                    type: "SHOW_BUTTON",
                    payload: {
                      show: false,
                    },
                  });
                  data.payload.forEach((item) => {
                    item.id = item.id.toString();
                    item.data.color =getRandomLightColor();
                    item.data.id =item.id.toString();
                  });
                  getHierarchy(data.payload)
                }
              }
            })
            .catch((err) => {
              console.log("vehicle", err);
            });
        };
        const getHierarchy = async (roles) => {
          await fetch(`${baseUrl}/mgmt/roles-hierarchy`, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${authtoken}`,
            },
          })
            .then((res) => res.json())
            .then((data) => {
              if (data.metadata) {
                if (data.metadata.success) {
                   console.log(roles,"here is the roles")
                   console.log(data.payload,"here is the Positioning")
                   data.payload.forEach((item) => {
                    item.id = item.id.toString();
                    item.style = {strokeWidth:2, stroke: '#1e1e2d',}
                    item.type = 'buttonedge'
                    item.markerEnd= {
                      type: MarkerType.ArrowClosed,
                      width: 20,
                      height: 20,
                      color: '#1e1e2d',
                    }
                  });
                   dispatch({
                    type: "GET_ROLES",
                    payload: {
                      edges: data.payload,
                      roles: roles,
                    },
                  });
                   dispatch({
                    type: "GET_ROLES",
                    payload: {
                      edges: data.payload,
                      roles: roles,
                    },
                  });
                }
              }
            })
            .catch((err) => {
              console.log("vehicle", err);
            });
        };

        const handleCheckAllChange = (event) => {
          setList((prevData) => {
            const newData = [...prevData];
      
            // Update the checked status for all checkboxes
            newData.forEach((parent) => {
              parent.data = parent?.data?.map((item) => ({
                ...item,
                checked: event.target.checked,
              }));
            });
      
            return newData;
          });
        };
        const handleSingleCheckAll = (index,event) => {
          console.log(event.target.checked,"this is working")
          setList((prevData) => {
            const newData = [...prevData];
      
            // Update the checked status for all checkboxes
            newData.forEach((parent,ind) => {
              if(index==ind){
                parent.data = parent?.data?.map((item) => ({
                  ...item,
                  checked: event.target.checked,
                }));
              }else{
              }
            });
      
            return newData;
          });
        };

        const handleCheckboxChange = (parentIndex, childIndex) => {
          let previous = null;
      
          // for (let i = 0; i < myRoleIndexArray.length; i++) {
          //   if (myRoleIndexArray[i] === itemId) {
          //     previous = myRoleIndexArray[i - 1];
          //     break;
          //   } else if (myRoleIndexArray[i] < itemId) {
          //     previous = myRoleIndexArray[i];
          //   } else {
          //     break;
          //   }
          // }
          setList((prevData) => {
            const newData = [...prevData];
            // const parentIndex = newData.findIndex((parent) => parent.id == parentId);
            // const childIndex = newData[parentIndex].data.findIndex((item) => item.id == itemId);
            // console.log(parentIndex)
            // console.log(childIndex)
      
            newData[parentIndex].data[childIndex].checked = !newData[parentIndex].data[childIndex].checked;
            return newData;
          });
      
          // setList((prevData) => {
          //   const newData = [...prevData];
          //   const itemIndex = newData.findIndex((item) => item.id === itemId);
          //   newData[itemIndex].checked = !newData[itemIndex].checked;
          //   return newData;
          // });
          // if(itemId !=previous){
          //   setList((prevData) => {
          //     const newData = [...prevData];
          //     const itemIndex = newData.findIndex((item) => item.id === previous+1);
          //     console.log(itemIndex)
          //     newData[itemIndex].checked = true
          //     return newData;
          //   });
          // }
          // console.log(previous)
          // console.log(itemId)
          // if(itemId ==previous){
          //   setList((prevData) => {
          //     const newData = [...prevData];
          //     const itemIndex = newData.findIndex((item) => item.id === previous+1);
          //     console.log(itemIndex)
          //     newData[itemIndex].checked = !newData[itemIndex].checked
          //     return newData;
          //   });
          // }
        };
      const openEdit = (item) => {
        setSelectedObj(item);
        seteditModal(true);
        setaddModal(true);
      };
      const saveRole = (values) => {
        setError(null);
        setisLoading(true);
        let url = editModal
          ? `mgmt/roles/${selectedObj.id}?_method=PUT`
          : "mgmt/roles";
    
        fetch(`${baseUrl}/${url}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authtoken}`,
          },
          body: JSON.stringify(values),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.metadata.success) {
              setaddModal(false);
              toast.success(data.metadata.message);
              getRoles();
              setisLoading(false);
            } else if (!data.metadata.success) {
              setError(Object.values(data.metadata.message));
              setisLoading(false);
              // Object.values(data.metadata.message).map(msg => {
              //     toast.error(msg)
              //     setisLoading(false)
              // })
            }
          })
          .catch((err) => {
            console.log(err);
            setisLoading(false);
          });
      };


      const opendeleteModal = (id) => {
        setSelectedId(id);
        setdeleteModal(true);
      };

      const openAttachModal = (item, index) => {
        setSelectedPermissionModal(item);
        // let arr = [...roles];
        setRecursiveLoading(true)
        // setroles(arr);
        getPermissionsbyRole(item.id, index);
        // setSelectedId(item.id)
        // setattachModal(true)
      };


      const getPermissionsbyRole = (id, index) => {
        console.log("running");
    
        // let arrCopy = [...roles];
        fetch(`${baseUrl}/mgmt/roles/${id}/permissions`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${authtoken}`,
          },
        })
          .then((res) => res.json())
          .then((data) => {
            let dummy = [];
            for (let i = 0; i < data.payload.length; i++) {
              dummy[i] = data.payload[i].id;
            }
    
            let checkboxes = list;
            list.map((item, index) => {
              if (dummy.includes(item.id)) {
                item["checked"] = true;
                item["selected"] = true;
                checkboxes[index] = item;
              } else {
                item["checked"] = false;
                item["selected"] = false;
                checkboxes[index] = item;
              }
            });
            console.log("List", checkboxes);
            console.log(checkboxes, "fsdfhgsdhf")
    
            const outputArray = [];
    
            checkboxes.forEach((item) => {
              const [category, action] = item.name.split(".");
              let existingCategory = outputArray.find((categoryObj) => categoryObj.name === category);
    
              if (!existingCategory) {
                existingCategory = { name: category, data: [] };
                outputArray.push(existingCategory);
              }
    
              existingCategory.data.push(item);
            });
         console.log(outputArray,"here it is")
            setList(outputArray);
            setSelectedId(id);
            setRecursiveLoading(false)
            // arrCopy[index].isLoading = false;
    
            // setroles(arrCopy);
            setattachModal(true);
            // if (data.metadata.success) {
    
            // }
          });
      };

     const getFreshPermissions=()=>{
      fetch(`${baseUrl}/mgmt/user-profile`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${authtoken}`
        }
      }).then(res => res.json())
        .then((data) => {
          if (data.metadata.success) {
            console.log("ya hy user",data.payload)
            dispatch({
              type: "ADD_USER",
              payload: {
                isAuthenticated: true,
                // authtoken: user.payload.token,
                user: data.payload,
              },
            });

          }
        }).catch(err => {
          console.log(err)
        })
     }

      const attachSubmit = () => {
        // const permissionsList = list
        //   .filter((item) => item.checked)
        //   .map((item) => item.id);
        let arr=[]
         list.map((mainItem)=>(
          mainItem.data.filter((item) => {
            if(item.checked){
              arr.push(item.id)
            }
          
          })
        ))
        console.log(arr)
          
        const formData = new FormData();
    
        for (let i = 0; i < arr.length; i++) {
          formData.append(`permissions[${i}]`, arr[i]);
        }
    
        fetch(`${baseUrl}/mgmt/roles/${SelectedId}/attach-permissions`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${authtoken}`,
          },
          body: formData,
        })
          .then((res) => res.json())
          .then((data) => {
            getPermissions();
            if (data.metadata.success) {
              if(user.role[0].id==SelectedId){
                getFreshPermissions()
              }
              setattachModal(false);
              toast.success(data.metadata.message);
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
                if(data.metadata.message !=""){
                  toast.error(data.metadata.message);
                }
              }
              setattachModal(false);

            } else {
              toast.error(`Something went wrong`);
              setattachModal(false);
            }
          })
          .catch((err) => {
            console.log(err);
          });
      };

      const getPermissions = () => {
        setloading(true);
        fetch(`${baseUrl}/asset/permissions`, {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${authtoken}`,
          },
        })
          .then((res) => res.json())
    
          .then((data) => {
            setloading(false);
    
            ///old
            //  let res= data.payload.sort((a, b) => a.name.localeCompare(b.name));
            //  data.payload=res
    
            ///new
            data.payload.sort((a, b) => {
              const nameA = a.name.split(".")[0];
              const nameB = b.name.split(".")[0];
              return nameA.localeCompare(nameB);
            });
    
            console.log("i think so permission", data.payload);
            convertToIndexArray(data.payload);
    
    
            setList(data.payload);
          })
          .catch((err) => {
            setloading(false);
            console.log(err);
          });
      };

      const convertToIndexArray = (array) => {
        const dummy = array.map((item, i) => {
          const newObj = new Object();
          newObj.index = i;
          newObj.name = item.name.split(".")[0];
          return newObj;
        });
    
        const uniqueArr = dummy.reduce((result, current) => {
          const existingObject = result.find((item) => item.name === current.name);
          if (!existingObject) {
            result.push(current);
          }
          return result;
        }, []);
        let finnal = [];
        uniqueArr.map((ss) => {
          finnal.push(ss.index);
        });
    
        console.log(finnal);
        setMyRoleIndexArray(finnal);
      };

      const getAlreadyAssignedGroups = (id) => {
        setButtonOneLoading(true);
        fetch(`${baseUrl}/mgmt/role/${id}/assigned/leave-groups`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${authtoken}`,
          },
        })
          .then((res) => res.json())
          .then((resp) => {
            if (resp.metadata.success) {
              let temparr = [];
              resp.payload.forEach((item) => {
                temparr.push({
                  label: item.name,
                  value: item.id,
                });
              });
              setDefHoliGroups(temparr);
              setOpen2(false);
              setOpen(true);
              setButtonOneLoading(false);
            }
          });
      };
    
    
      const getAlreadyAssignedRotaGroups = (id) => {
        setButtonTwoLoading(true);
        fetch(`${baseUrl}/mgmt/role/${id}/assigned/rotas`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${authtoken}`,
          },
        })
          .then((res) => res.json())
          .then((resp) => {
            if (resp.metadata.success) {
              let temparr = [];
              resp.payload.forEach((item) => {
                temparr.push({
                  label: item.name,
                  value: item.id,
                });
              });
              setDefRotaGroups(temparr);
              setOpen(false);
              setOpen2(true);
              setButtonTwoLoading(false);
            }
          });
      };
      const text = <span>Assigned Users</span>;
  return (
    <>
      <Handle
        type="target"
        position={Position.Top}
        style={{ background: '#1e1e2d',height:"15px",width:"25px",borderRadius:"5px" }}
        onConnect={(params) => console.log('handle onConnect', params)}
        isConnectable={isConnectable}
      />
    <div className="node-template" style={{backgroundColor:`${data.color}`}}>
            <div className='hierarchy-title'>
            <strong >{data?.name}</strong>
            </div>
            {/* <div className='giving-min-hight'>
            <Space size="middle">
                              <AvatarGroup max={4}>
                              {
                                data.users?.map((usr) => (
                                    <Avatar sizes='small' style={{ backgroundColor: `#${usr.color}` }} alt={usr?.first_name?.toUpperCase()} src="#" />
                                  ))
                                }

                              </AvatarGroup>
                            </Space>
        
            </div> */}
            <div className='myLine'></div>
            <Space size="middle">
            {PremissionChecker(user,"role.update") ? (
            <FaRegEdit
    className='editRoleIcon'
           onClick={ () => openEdit(data)} 
          //  style={{fontSize:"1.5rem",cursor:"pointer"}}
           />
            ): ''}
          {/* <IoSettingsOutline
        //   onClick={() => assignRolesOpner(node)}
           style={{fontSize:"1.5rem",cursor:"pointer"}}/> */}
          {recusiveLoading || loading  || list.length ==0 ? (
  <Spinner
    size="sm"
    animation="border"
    color="primary"
  />
) : (
  PremissionChecker(user,"role.permissions_attach") ? (
  <FaUserCheck
     onClick={()=>history.push(`/permissions/${data.id}`,data)}
    // onClick={() => openAttachModal(data, data.id)}
    style={{ fontSize: "1.5rem", cursor: "pointer" }}
  />) : ''
)}
 {PremissionChecker(user,"role.delete") ? (
          <MdDeleteOutline
           onClick={() => opendeleteModal(data.id)} 
           style={{fontSize:"1.5rem",cursor:"pointer"}}/> ) :""}
         
             {/* <Popover placement="rightBottom" title={text} content={<>
              <List
      bordered
      dataSource={data.users}
      renderItem={(item) => (
        <List.Item>
          <Typography.Text>{item.first_name} {item.last_name}</Typography.Text> 
        </List.Item>
      )}
    />
              </>}>
             <FaList
    style={{fontSize:"1.5rem",cursor:"pointer"}}/>
        </Popover> */}
            </Space>
            <div className='myLine'></div>
        

              {/* <span>{node.name} </span> */}
                <h6 className='my-2'>Assigned Users</h6>
            <div className='myLine2'></div>
              <div className='row' style={{width:"100%"}}>
{data?.users?.length>0 && data?.users?.map((usr)=>(
  <div className='col-md-12 d-flex' style={{marginBottom:"5px"}}>
               <Avatar sizes='small' style={{ backgroundColor: `#${usr.color}` }} alt={usr?.first_name?.toUpperCase()} src="#" />
               <h5 style={{marginTop:"10px",marginLeft:"5px"}}>{usr.first_name} {usr.last_name}</h5>
               </div>
))}         
</div>
            </div>
      <Handle
        type="source"
        position={Position.Bottom}
        id="a"
        style={{ top: "97%", background: '#1e1e2d',height:"15px",width:"25px",borderRadius:"5px" }}
        isConnectable={isConnectable}
      />

<Modal show={addModal}>
        <Modal.Header>{editModal ? "Edit Role" : "Add new Role"}</Modal.Header>
        <AddRole
          customer={{
            name: editModal ? selectedObj.name : "",
          }}
          isEdit={editModal ? true : false}
          saveCustomer={(values) => saveRole(values)}
          onHide={() => setaddModal(false)}
          actionsLoading={isLoading}
          errors={error}
        />
      </Modal>
      <DeleteModal
        HideModal={() => setdeleteModal(false)}
        visible={deleteModal}
        // id={SelectedId}
        method="DELETE"
        reload={getRoles}
        url={`${baseUrl}/mgmt/roles/${SelectedId}`}
      />



<Modal size="xl" show={attachModal} onHide={() => {
         getPermissions();
        setattachModal(false)}}>
        <Modal.Header>{"Attach Permission"}</Modal.Header>
        <Modal.Body>
          {/* <ReactSelect
                        defaultValue={selecetedPerm}
                        options={list}
                        isMulti
                        // loading={true}
                        name="roles"
                        onChange={e => onChangePerm(e)}
                        className="basic-multi-select"
                        classNamePrefix="select"
                    /> */}
          {/* <Select
                        mode="multiple"
                        allowClear
                        style={{
                            width: '100%',
                        }}
                        placeholder="Please select"
                        defaultValue={selecetedPerm}
                        onChange={onChangePerm}
                        options={list}
                    /> */}
          <div
            style={{ height: "500px", overflowY: "scroll" }}
            className="permsonScoller"
          >
            <div className="container-fluid">
            <div className="row">
              <div className="col-md-2 pt-2">
                <Checkbox
                  checked={list.every((parent) => parent?.data?.every((item) => item.checked === true))}

                  onChange={handleCheckAllChange}
                >
                  Check All
                </Checkbox>
              </div>
              <div className="col-md-10 d-flex">
                {buttonOneLoading ? (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      width: "150px",
                    }}
                  >
                    <Spinner animation="border" />
                  </div>
                ) : (
                  PremissionChecker(user,"role.leave_group_list") &&
                  <button
                    onClick={() => {
                      getAlreadyAssignedGroups(selectedPermissionModal.id);
                    }}
                    className="btn btn-primary"
                  >
                    Assign Holiday Groups
                  </button>
                )}
                {buttonTwoLoading ? (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      width: "150px",
                    }}
                  >
                    <Spinner animation="border" />
                  </div>
                ) : (
                  PremissionChecker(user,"role.rota_list") &&
                  <button
                    onClick={() => {
                      getAlreadyAssignedRotaGroups(selectedPermissionModal.id);
                    }}
                    className="btn btn-primary mx-2"
                  >
                    Assign Rota Groups
                  </button>
                )}
              </div>
            </div>
            </div>
           

            <Divider style={{ marginBottom: "0px" }} />
            <div
            // className="row"
            //   style={{
            //       display: 'flex',
            //       flexWrap: 'wrap',

            //   }}
            >
              {/* <div className="row container-fluid">
                {list.map((user, i) => (
                  <>
                    {myRoleIndexArray.includes(i) ? (
                      <>
                        <div className="col-md-12">
                          <h4 className={"mt-5"}>
                            {textChanger(user.name.split(".")[0])}
                          </h4>
                        </div>
                      </>
                    ) : null}

                    <div className="col-md-4">
                      <span
                      //   style={{ width: "25%"}}
                      >
                        <Checkbox
                          style={{ paddingRight: "30px", paddingTop: "5px" }}
                          className="givingspace"
                          checked={user.checked}
                          onChange={(event) => handleCheckboxChange(user.id)}
                        >
                          {user.description}
                        </Checkbox>
                      </span>
                    </div>
                  </>
                ))}
              </div> */}
              <Tabs
                variant="scrollable"
                scrollButtons="auto"
                value={value}
                onChange={handleChange}
                aria-label="simple tabs example"
              >
                {list.map((tab, i) => (
                  <Tab label={tab.name.replace(/_/g, ' ')} {...a11yProps(i)} key={i} />
                ))}
              </Tabs>
              {
                list.map((tab, i) => (
                  <TabPanel value={value} index={i}>
                    <div className="col-md-4">
                    <Checkbox
                              style={{ paddingRight: "30px", paddingTop: "5px" }}
                              className="givingspace"
                              checked={list[i]?.data?.every((item) => item.checked === true)}
                              onChange={(event) => handleSingleCheckAll(i,event)}
                            >
                              Check All
                            </Checkbox>
                    </div>
                     
                    {
                      tab?.data?.map((item,index) => (
                        <div className="col-md-4">
                  
                            <Checkbox
                              style={{ paddingRight: "30px", paddingTop: "5px" }}
                              className="givingspace"
                              checked={item.checked}
                              onChange={(event) => handleCheckboxChange(i, index)}
                            >
                              {item.description}
                            </Checkbox>
                   

                        </div>
                      ))
                    }

                  </TabPanel>
                ))
              }
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer>
          <button
            onClick={() => {
         getPermissions()
              setattachModal(false)}}
            className="btn btn-danger"
          >
            Cancel
          </button>
          {PremissionChecker(user, "role.permissions_attach") ? (
            <button onClick={() => attachSubmit()} className="btn btn-primary">
              Save
            </button>
          ) : null}
        </Modal.Footer>
      </Modal>

      <AssignRotaAndHoliday
        url={`${baseUrl}/mgmt/role/${selectedPermissionModal.id}/assign/leave-groups`}
        defaultValues={defHoliGroups}
        title={"Holiday Groups"}
        open={open}
        role={selectedPermissionModal}
        list={allHoliGroups}
        handleClose={() => setOpen(false)}
        type="holiday"
      />
      <AssignRotaAndHoliday
        url={`${baseUrl}/mgmt/role/${selectedPermissionModal.id}/assign/rotas`}
        title={"Rota Groups"}
        defaultValues={defRotaGroups}
        open={open2}
        role={selectedPermissionModal}
        list={allRotaGroups}
        handleClose={() => setOpen2(false)}
        type="rota"
      />
    </>
  );
});