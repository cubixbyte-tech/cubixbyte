import React, { useEffect, useMemo, useState } from "react";
import BootstrapTable from "react-bootstrap-table-next";
import paginationFactory, {
    PaginationProvider,
} from "react-bootstrap-table2-paginator";
import './styles.css'
import * as columnFormatters from "../../modules/ECommerce/pages/customers/customers-table/column-formatters";
import * as uiHelpers from "../../../app/modules/ECommerce/pages/customers/CustomersUIHelpers";
import { Pagination } from '../../../../src/_metronic/_partials/controls'
import { Modal, Spinner } from "react-bootstrap";
import LinearProgress from '@material-ui/core/LinearProgress';
import {
    Card,
    CardBody,
    CardHeader,
    CardHeaderToolbar,
} from "../../../_metronic/_partials/controls";
import { useCustomersUIContext } from "../../modules/ECommerce/pages/customers/CustomersUIContext";
import { baseUrl } from '../../../services/config'
import DeleteRole from "./DeleteRole";
import AddRole from "./AddRole";
import { headers } from "../../../services/headers";
import { toast } from "react-hot-toast";
import DeleteModal from "../../components/DeleteModal/DeleteModal";
import ReactSelect from 'react-select'
import { PremissionChecker } from "../../../services/PremissionChecker";
import { useSelector } from "react-redux";
import { Select, Space } from 'antd';
import { Checkbox, Divider } from 'antd';


const Roles = () => {

    const user = useSelector(state => state.user.user)


    const authtoken = localStorage.getItem("userToken");

    const initialFilter = {
        pageNumber: 1,
        pageSize: 10,
    };


    const [isLoading, setisLoading] = useState(false)
    const [queryParams, setQueryParamsBase] = useState(initialFilter);
    const [loading, setloading] = useState(false)
    const [addModal, setaddModal] = useState(false);
    const [deleteModal, setdeleteModal] = useState(false);
    const [editModal, seteditModal] = useState(false);
    const [roles, setroles] = useState([])
    const [selectedObj, setSelectedObj] = useState({})
    const [SelectedId, setSelectedId] = useState('')
    const [attachModal, setattachModal] = useState(false)
    const [list, setList] = useState([])
    const [selecetedPerm, setselecetedPerm] = useState([])

    const [error, setError] = useState(null)

    useEffect(() => {
        getAllBrands()
    }, [])


    const getAllBrands = () => {
        setloading(true)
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
                setloading(false)
                console.log("brands List", data.payload);
                let newShifts = data.payload
                data.payload.map((item, i) => {
                    item['isLoading'] = false
                    newShifts[i] = item
                })
                console.log('ne', newShifts)
                setroles(newShifts)
            })
            .catch((err) => {
                setloading(false)
                console.log(err);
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
        console.log(page)
        setQueryParamsBase({
            pageNumber: page,
        });
    };


    const onPaginationSelectChange = () => {
        setQueryParamsBase({
            pageNumber: 1,
        });
    }


    const columns = [
        {
            dataField: 'id',
            text: 'ID'
        }, {
            dataField: 'name',
            text: 'Role Name',

        },
        {
            dataField: "action",
            text: "Actions",
            formatter: columnFormatters.RolesFormatter,
            formatExtraData: {
                user: user,
                attachPermissions: (item, i) => openAttachModal(item, i),
                openEditCustomerDialog: (item) => openEdit(item),
                openDeleteCustomerDialog: (id) => opendeleteModal(id),
            },
            classes: "text-right pr-0",
            headerClasses: "text-right pr-3",
            style: {
                minWidth: "100px",
            },
        },
    ];




    const openAttachModal = (item, index) => {
        let arr = [...roles]
        arr[index].isLoading = true
        setroles(arr)
        getPermissionsbyRole(item.id, index)
        // setSelectedId(item.id)
        // setattachModal(true)
    }


    const opendeleteModal = id => {
        setSelectedId(id)
        setdeleteModal(true)

    }


    const openEdit = (item) => {
        setSelectedObj(item)
        seteditModal(true)
        setaddModal(true)
    }



    const saveRole = values => {
        setError(null)
        setisLoading(true)
        let url = editModal ? `mgmt/roles/${selectedObj.id}?_method=PUT` : 'mgmt/roles'

        fetch(`${baseUrl}/${url}`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${authtoken}`,
            },
            body: JSON.stringify(values)
        }).then(res => res.json())
            .then((data) => {
                if (data.metadata.success) {
                    setaddModal(false)
                    toast.success(data.metadata.message)
                    getAllBrands()
                    setisLoading(false)

                } else if (!data.metadata.success) {
                    setError(Object.values(data.metadata.message))
                    setisLoading(false)
                    // Object.values(data.metadata.message).map(msg => {
                    //     toast.error(msg)
                    //     setisLoading(false)
                    // })
                }

            }).catch(err => {
                console.log(err);
                setisLoading(false)

            })


    }



    useEffect(() => {
        getPermissions()
    }, [])


    const getPermissions = () => {
        setloading(true)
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
                setloading(false)
                console.log("i think so permission",data.payload)
                setList(data.payload)
            })
            .catch((err) => {
                setloading(false)
                console.log(err);
            });
    };



    const getPermissionsbyRole = (id, index) => {


        console.log('running');

        let arrCopy = [...roles]
        fetch(`${baseUrl}/mgmt/roles/${id}/permissions`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${authtoken}`,
            }
        }).then(res => res.json())
            .then(data => {

                let dummy = []
                for (let i = 0; i < data.payload.length; i++) {
                    dummy[i] = data.payload[i].id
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
                
                setList(checkboxes)
                setSelectedId(id)
                arrCopy[index].isLoading = false

                setroles(arrCopy)
                setattachModal(true)
                // if (data.metadata.success) {

                // }
            })
    }





 

    const onChangePerm = (perm) => {
        console.log(perm);
        setselecetedPerm(perm)

    }


    const attachSubmit = () => {


        const permissionsList = list
            .filter(item => item.checked)
            .map(item => item.id);
        const formData = new FormData()

        for (let i = 0; i < permissionsList.length; i++) {
            formData.append(`permissions[${i}]`, permissionsList[i]);
        }

        fetch(`${baseUrl}/mgmt/roles/${SelectedId}/attach-permissions`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${authtoken}`,
            },
            body: formData
        }).then(res => res.json())
            .then((data) => {
                if (data.metadata.success) {
                    setattachModal(false)
                    toast.success(data.metadata.message)
                } else if (!data.metadata.success) {
                    Object.values(data.metadata.message).map(msg => {
                        toast.error(msg)
                        setattachModal(false)
                    })
                }
            }).catch(err => {
                console.log(err)
            })
    }





    const handleCheckboxChange = (itemId) => {
        setList(prevData => {
            const newData = [...prevData];
            const itemIndex = newData.findIndex(item => item.id === itemId);
            newData[itemIndex].checked = !newData[itemIndex].checked;
            return newData;
        });
    };

    const handleCheckAllChange = (event) => {
        setList(prevData => {
            const newData = [...prevData];
            newData.forEach(item => item.checked = event.target.checked);
            return newData;
        });
    };


    return (
        <div>
            {loading ? <LinearProgress /> : null}
            <Card>
                <CardHeader title="Roles list">
                    <CardHeaderToolbar>
                        {
                            PremissionChecker(user, "role.create") ?
                                <button
                                    onClick={() => {
                                        seteditModal(false)
                                        setaddModal(true)
                                    }}
                                    type="button"
                                    className="btn btn-primary"

                                >
                                    New Role
                                </button> :
                                null
                        }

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
            <Modal
                show={addModal}
            >
                <Modal.Header>{editModal ? 'Edit Role' : 'Add new Role'}</Modal.Header>
                <AddRole
                    customer={{
                        name: editModal ? selectedObj.name : ''
                    }}
                    isEdit={editModal ? true : false}

                    saveCustomer={values => saveRole(values)}
                    onHide={() => setaddModal(false)}
                    actionsLoading={isLoading}
                    errors={error}

                />
            </Modal>


            <Modal size='xl' show={attachModal}>
                <Modal.Header>{'Attach Permission'}</Modal.Header>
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
                    <Checkbox onChange={handleCheckAllChange}>Check All</Checkbox>

                    <Divider />
                    <div
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',

                        }}
                    >
                        {
                            list.map((user, i) => (
                                <div style={{ width: '25%' }}>

                                    <Checkbox
                                        checked={user.checked}
                                        onChange={(event) => handleCheckboxChange(user.id)}

                                    >
                                        {user.name}
                                    </Checkbox>
                                </div>
                            ))
                        }

                    </div>


                </Modal.Body>

                <Modal.Footer>
                    <button
                        onClick={() => setattachModal(false)}
                        className="btn btn-danger">
                        Cancel
                    </button>
                    {
                        PremissionChecker(user, "role.permissions_attach") ?
                            <button
                                onClick={() => attachSubmit()}
                                className="btn btn-primary">
                                Attach
                            </button>
                            :
                            null
                    }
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

        </div >
    )
}

export default Roles