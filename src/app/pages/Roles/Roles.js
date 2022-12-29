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