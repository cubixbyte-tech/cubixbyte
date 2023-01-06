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


const Roles = () => {



    const authtoken = localStorage.getItem("userToken");

    const initialFilter = {
        pageNumber: 1,
        pageSize: 10,
    };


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

    useEffect(() => {
        getAllBrands()
    }, [])


    const getAllBrands = () => {
        setloading(true)
        fetch(`${baseUrl}/admin/roles`, {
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
                setroles(data.payload)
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
            formatter: columnFormatters.ActionsColumnFormatter,
            formatExtraData: {
                attachPermissions: (item) => openAttachModal(item),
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




    const openAttachModal = (item) => {
        getPermissionsbyRole(item.id)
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

        let url = editModal ? `admin/roles/${selectedObj.id}?_method=PUT` : 'admin/roles'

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
                } else if (!data.metadata.success) {
                    toast.error(data.metadata.message)

                }

            }).catch(err => {
                console.log(err);
            })


    }



    useEffect(() => {
        getPermissions()
    }, [])



    const getPermissionsbyRole = id => {
        fetch(`${baseUrl}/admin/roles/${id}/permissions`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${authtoken}`,
            }
        }).then(res => res.json())
            .then(data => {
                let arr = []
                data.payload.forEach(element => {
                    arr.push({
                        label: element.name,
                        value: element.name
                    })
                });

                console.log("List", data.payload);
                setselecetedPerm(arr)
                setSelectedId(id)
                setattachModal(true)
                // if (data.metadata.success) {

                // }
            })
    }





    const getPermissions = () => {
        setloading(true)
        fetch(`${baseUrl}/admin/permissions`, {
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
                let arr = []
                data.payload.forEach(element => {
                    arr.push({
                        label: element.name,
                        value: element.name
                    })
                });

                setList(arr)


            })
            .catch((err) => {
                setloading(false)
                console.log(err);
            });
    };


    const onChangePerm = (perm) => {
        setselecetedPerm(perm)
    }


    const attachSubmit = () => {


        const permissionsList = selecetedPerm.map(item => item.value)
        const formData = new FormData()

        for (let i = 0; i < permissionsList.length; i++) {
            formData.append(`permissions[${i}]`, permissionsList[i]);
        }
        fetch(`${baseUrl}/admin/roles/${SelectedId}/attach-permissions`, {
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

    return (
        <div>
            {loading ? <LinearProgress /> : null}
            <Card>
                <CardHeader title="Roles list">
                    <CardHeaderToolbar>
                        <button
                            onClick={() => {
                                seteditModal(false)
                                setaddModal(true)
                            }}
                            type="button"
                            className="btn btn-primary"

                        >
                            New Role
                        </button>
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
                />
            </Modal>


            <Modal show={attachModal}>
                <Modal.Header>{'Attach Permission'}</Modal.Header>
                <Modal.Body>
                    <ReactSelect
                        defaultValue={selecetedPerm}
                        options={list}
                        isMulti
                        // loading={true}
                        name="roles"
                        onChange={e => onChangePerm(e)}
                        className="basic-multi-select"
                        classNamePrefix="select"
                    />
                </Modal.Body>

                <Modal.Footer>
                    <button
                        onClick={() => setattachModal(false)}
                        className="btn btn-danger">
                        Cancel
                    </button>
                    <button
                        onClick={() => attachSubmit()}
                        className="btn btn-primary">
                        Attach
                    </button>
                </Modal.Footer>
            </Modal>

            <DeleteModal
                HideModal={() => setdeleteModal(false)}
                visible={deleteModal}
                // id={SelectedId}
                method="DELETE"
                reload={getAllBrands}
                url={`${baseUrl}/admin/roles/${SelectedId}`}
            />

        </div >
    )
}

export default Roles