import React, { useEffect, useMemo, useState } from "react";
import BootstrapTable from "react-bootstrap-table-next";
import paginationFactory, {
  PaginationProvider,
} from "react-bootstrap-table2-paginator";
import "./styles.css";
import * as columnFormatters from "../../modules/ECommerce/pages/customers/customers-table/column-formatters";
import * as uiHelpers from "../../../app/modules/ECommerce/pages/customers/CustomersUIHelpers";
import { Pagination } from "../../../../src/_metronic/_partials/controls";
import { Modal, Spinner } from "react-bootstrap";
import LinearProgress from "@material-ui/core/LinearProgress";
import {
  Card,
  CardBody,
  CardHeader,
  CardHeaderToolbar,
} from "../../../_metronic/_partials/controls";
import { useCustomersUIContext } from "../../modules/ECommerce/pages/customers/CustomersUIContext";
import { baseUrl } from "../../../services/config";
import DeleteRole from "./DeleteRole";
import AddRole from "./AddRole";
import { headers } from "../../../services/headers";
import { toast } from "react-hot-toast";
import DeleteModal from "../../components/DeleteModal/DeleteModal";
import ReactSelect from "react-select";
import { PremissionChecker } from "../../../services/PremissionChecker";
import { useSelector } from "react-redux";
import { Select, Space } from "antd";
import { Checkbox, Divider } from "antd";
import AssignRotaAndHoliday from "../../components/AssignRotaAndHoliday/AssignRotaAndHoliday";
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import { Box, Typography } from "@material-ui/core";
import AssignRoleModal from "../../components/AssignRoleModal/AssignRoleModal";
import {useHistory} from 'react-router-dom'
const Roles = () => {
  const user = useSelector((state) => state.user.user);

  const authtoken = localStorage.getItem("userToken");

  const initialFilter = {
    pageNumber: 1,
    pageSize: 10,
  };

  const [isLoading, setisLoading] = useState(false);
  const [queryParams, setQueryParamsBase] = useState(initialFilter);
  const [loading, setloading] = useState(false);
  const [addModal, setaddModal] = useState(false);
  const [deleteModal, setdeleteModal] = useState(false);
  const [editModal, seteditModal] = useState(false);
  const [roles, setroles] = useState([]);
  const [selectedObj, setSelectedObj] = useState({});
  const [SelectedId, setSelectedId] = useState("");
  const [attachModal, setattachModal] = useState(false);
  const [list, setList] = useState([]);
  const [selecetedPerm, setselecetedPerm] = useState([]);
  const [myRoleIndexArray, setMyRoleIndexArray] = useState([]);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [selectedPermissionModal, setSelectedPermissionModal] = useState({});
  const [allHoliGroups, setAllHoliGroups] = useState([]);
  const [allRotaGroups, setAllRotaGroups] = useState([]);
  const [defHoliGroups, setDefHoliGroups] = useState([]);
  const [defRotaGroups, setDefRotaGroups] = useState([]);
  const [buttonOneLoading, setButtonOneLoading] = useState(false);
  const [buttonTwoLoading, setButtonTwoLoading] = useState(false);
  const [rolesWithoutIt,setRolesWithoutIt]=useState([])
  const [assingRoleModal,setAssignRoleModal]=useState(false)
  const [mySelectedRole,setMyselectedRole]=useState({})
  const [hierarchyLoading,setHierarchyLoading]=useState(false)
  const [value, setValue] = React.useState(0);
const [hierarchy,setHierarchy]=useState([])
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };


  useEffect(() => {
    getAllBrands();
    getAllHolidayGropups();
    getAllRotaGropups();
  }, [attachSubmit]);
  console.log(list);
  const getAllBrands = () => {
    getHierarchy()
    setloading(true);
    fetch(`${baseUrl}/mgmt/roles`, {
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
        console.log("brands List", data.payload);
        let newShifts = data.payload;
        data.payload.map((item, i) => {
          item["isLoading"] = false;
          item["sr_no"] = i + 1;
          newShifts[i] = item;
        });
        console.log("ne", newShifts);
        setroles(newShifts);
      })
      .catch((err) => {
        setloading(false);
        console.log(err);
      });
  };

  const getAllHolidayGropups = () => {
    fetch(`${baseUrl}/mgmt/leave-groups`, {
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

          setAllHoliGroups(temparr);
        }
      });
  };
  const getHierarchy = () => {
    setHierarchyLoading(true)
    fetch(`${baseUrl}/mgmt/roles-hierarchy`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())
      .then((resp) => {
    setHierarchyLoading(false)
        if (resp.metadata.success) {
          console.log(resp.payload,"=>>>>>>>>>>>");
          setHierarchy(resp.payload);
        }
      });
  };
  const getAllRotaGropups = () => {
    fetch(`${baseUrl}/mgmt/rotas`, {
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
          setAllRotaGroups(temparr);
        }
      });
  };
  const history=useHistory()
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

  const options = {
    custom: true,
    totalSize: roles.length,
    sizePerPageList: uiHelpers.sizePerPageList,
    sizePerPage: queryParams.pageSize,
    page: queryParams.pageNumber,
  };

  const updatingQueryParams = (page) => {
    console.log(page);
    setQueryParamsBase({
      pageNumber: page,
    });
  };

  const onPaginationSelectChange = () => {
    setQueryParamsBase({
      pageNumber: 1,
    });
  };

  function a11yProps(index) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }

  const columns = [
    {
      dataField: "sr_no",
      text: "Sr.No",
    },
    {
      dataField: "name",
      text: "Role Name",
    },
    {
      dataField: "action",
      text: "Actions",
      formatter: columnFormatters.RolesFormatter,
      formatExtraData: {
        loading:loading,
        user: user,
        attachPermissions: (item, i) => openAttachModal(item, i),
        openEditCustomerDialog: (item) => openEdit(item),
        openDeleteCustomerDialog: (id) => opendeleteModal(id),
        assignRoles: (item) => assignRolesOpner(item),
      },
      classes: "text-right pr-0",
      headerClasses: "text-right pr-3",
      style: {
        minWidth: "100px",
      },
    },
  ];
const assignRolesOpner=(data)=>{
  console.log(data)
  if(data.children.length>0){
    data.children.forEach((item)=>{
      item['label']=item.name
      item['value']=item.id
  })
  }
  setMyselectedRole(data)
  const myroles=roles.filter((item)=>item.id !=data.id )
  let dummy=[]
  myroles.map((item)=>{
    dummy.push({
      label:item.name,
      value:item.id
    })
  })
  setRolesWithoutIt(dummy)
  setAssignRoleModal(true)
}
  const openAttachModal = (item, index) => {
    setSelectedPermissionModal(item);
    let arr = [...roles];
    arr[index].isLoading = true;
    setroles(arr);
    getPermissionsbyRole(item.id, index);
    // setSelectedId(item.id)
    // setattachModal(true)
  };

  const opendeleteModal = (id) => {
    setSelectedId(id);
    setdeleteModal(true);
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
          getAllBrands();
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

  useEffect(() => {
    getPermissions();
  }, []);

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

  const getPermissionsbyRole = (id, index) => {
    console.log("running");

    let arrCopy = [...roles];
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

        setList(outputArray);
        setSelectedId(id);
        arrCopy[index].isLoading = false;

        setroles(arrCopy);
        setattachModal(true);
        // if (data.metadata.success) {

        // }
      });
  };

  const onChangePerm = (perm) => {
    console.log(perm);
    setselecetedPerm(perm);
  };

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
        if (data.metadata.success) {
          setattachModal(false);
          getPermissions();

          toast.success(data.metadata.message);
        } else if (!data.metadata.success) {
          Object.values(data.metadata.message).map((msg) => {
            toast.error(msg);
            setattachModal(false);
          });
        }
      })
      .catch((err) => {
        console.log(err);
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


  const textChanger = (text) => {
    const spacedStr = text.replace(/_/g, " ");

    const words = spacedStr.split(" ");
    const capitalizedWords = words.map(
      (word) => word.charAt(0).toUpperCase() + word.slice(1)
    );
    const convertedStr = capitalizedWords.join(" ");
    return convertedStr;
  };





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

  console.log(list,"kiaa issue")


  return (
    <div>
      {loading ? <LinearProgress /> : null}
      <Card>
        <CardHeader title="Roles list">
          <CardHeaderToolbar>
          <button
                onClick={() => {
                  history.push('/view-hierarchy', { data: hierarchy });
                }}
                disabled={hierarchyLoading}
                type="button"
                className="btn btn-primary"
              >
                Hierarchy
              </button>
            {PremissionChecker(user, "role.create") ? (
              <button
                onClick={() => {
                  seteditModal(false);
                  setaddModal(true);
                }}
                type="button"
                className="btn btn-primary mx-2"
              >
                New Role
              </button>
            ) : null}
             
          </CardHeaderToolbar>
        </CardHeader>
        <CardBody>
          {/* <CustomersFilter />
                {customersUIProps.ids.length > 0 && <CustomersGrouping />}
                <CustomersTable /> */}
        </CardBody>
        <PaginationProvider pagination={paginationFactory(options)}>
          {({ paginationProps, paginationTableProps }) => {
            return (
              <>
                <Pagination
                  updatingQueryParams={updatingQueryParams}
                  onPaginationSelectChange={onPaginationSelectChange}
                  isLoading={loading}
                  paginationProps={paginationProps}
                >
                  <BootstrapTable
                    wrapperClasses="table-responsive"
                    bordered={false}
                    classes="table table-head-custom table-vertical-center overflow-hidden"
                    bootstrap4
                    keyField="id"
                    data={roles}
                    columns={columns}
                    defaultSorted={uiHelpers.defaultSorted}
                    {...paginationTableProps}
                  ></BootstrapTable>
                </Pagination>
                {/* )} */}
              </>
            );
          }}
        </PaginationProvider>
      </Card>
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

      <DeleteModal
        HideModal={() => setdeleteModal(false)}
        visible={deleteModal}
        // id={SelectedId}
        method="DELETE"
        reload={getAllBrands}
        url={`${baseUrl}/mgmt/roles/${SelectedId}`}
      />

<AssignRoleModal
 reload={getAllBrands}
data={rolesWithoutIt}
        HideModal={() => setAssignRoleModal(false)}
        visible={assingRoleModal}
        selectedItem={mySelectedRole}
        allRoles={roles}
      />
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
    </div>
  );
};

export default Roles;
