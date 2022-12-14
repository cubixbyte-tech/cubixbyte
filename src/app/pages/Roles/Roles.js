import React, { useState } from 'react'
import {
    Card,
    CardBody,
    CardHeader,
    CardHeaderToolbar,
} from '../../../_metronic/_partials/controls'
import BootstrapTable from 'react-bootstrap-table-next';
import paginationFactory from 'react-bootstrap-table2-paginator';
import { AddRole } from './AddRole';
import { Modal } from 'react-bootstrap';
import * as columnFormatters from "../../modules/ECommerce/pages/customers/customers-table/column-formatters";
import DeleteRole from './DeleteRole';




const Roles = () => {


    const [addModal, setaddModal] = useState(false);
    const [deleteModal, setdeleteModal] = useState(false);
    const [editModal, seteditModal] = useState(false);


    const products = [
        {
            id: 0,
            name: "Manger"
        },
        {
            id: 1,
            name: "tester",

        },
        {
            id: 2,
            name: "developer"
        },
        {
            id: 255,
            name: "developer"
        },
        {
            id: 298,
            name: "developer"
        },
        {
            id: 278,
            name: "developer"
        },
        {
            id: 245,
            name: "developer"
        },
        {
            id: 1452,
            name: "developer"
        },
        {
            id: 278,
            name: "developer"
        },
        {
            id: 462,
            name: "developer"
        },
        {
            id: 3562,
            name: "developer"
        },
        {
            id: 212,
            name: "developer"
        },
        {
            id: 122,
            name: "developer"
        },
        {
            id: 2123,
            name: "developer"
        },
        {
            id: 223,
            name: "developer"
        },
        {
            id: 31,
            name: "developer"
        },
    ]



    const columns = [
        {
            dataField: 'id',
            text: 'ID'
        }, {
            dataField: 'name',
            text: 'Role',

        },
        {
            dataField: "action",
            text: "Actions",
            formatter: columnFormatters.ActionsColumnFormatter,
            formatExtraData: {
                openEditCustomerDialog: (id) => openEdit(id),
                openDeleteCustomerDialog: (id) => setdeleteModal(true),
            },
            classes: "text-right pr-0",
            headerClasses: "text-right pr-3",
            style: {
                minWidth: "100px",
            },
        },
    ];


    const openEdit = (id) => {
        seteditModal(true)
        setaddModal(true)
    }



    const paginationOptions = {
        custom: true,
        totalSize: 20,
        // sizePerPageList: uiHelpers.sizePerPageList,
        // sizePerPage: customersUIProps.queryParams.pageSize,
        // page: customersUIProps.queryParams.pageNumber,
      };


    return (
        <div>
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

                <BootstrapTable
                    wrapperClasses="table-responsive"
                    bordered={false}
                    classes="table table-head-custom table-vertical-center overflow-hidden"
                    bootstrap4
                    keyField='id'
                    data={products}
                    columns={columns}
                    pagination={paginationFactory()} />

            </Card>
            <Modal
                show={addModal}
            >
                <Modal.Header>{editModal ? 'Edit Role' : 'Add new Role'}</Modal.Header>
                <AddRole
                    isEdit={editModal ? true : false}
                    saveCustomer={values => console.log(values)}
                    onHide={() => setaddModal(false)}
                />
            </Modal>

            <DeleteRole
                onHide={() => setdeleteModal(false)}
                show={deleteModal}
            />

        </div >
    )
}

export default Roles