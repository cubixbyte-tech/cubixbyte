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
import { baseUrl } from "../../../services/config";
import AddUser from "./AddUser";
import { toast } from "react-hot-toast";



export default function UsersList() {

  const initialFilter = {
    pageNumber: 1,
    pageSize: 10,
  };

  const authtoken = localStorage.getItem("userToken");

  const [queryParams, setQueryParamsBase] = useState(initialFilter);
  const [addModal, setaddModal] = useState(false);
  const [deleteModal, setdeleteModal] = useState(false);
  const [editModal, seteditModal] = useState(false);
  const [brands, setBrands] = useState([])
  const [loading, setloading] = useState(false)
  const [selectedId, setSelectedId] = useState("")
  const [editItem, setEditItem] = useState({})
  const customersUIContext = useCustomersUIContext();

  const [selectedObj, setSelectedObj] = useState({})

  useEffect(() => {
    getAllBrands()
  }, [])

  const getAllBrands = () => {
    setloading(true)
    fetch(`${baseUrl}/admin/users`, {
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
        setBrands(data.payload)
      })
      .catch((err) => {
        setloading(false)
        console.log(err);
      });
  };

  const columns = [
    // {
    //   dataField: "id",
    //   text: "ID",
    //   sort: true,
    //   // sortCaret: sortCaret,

    // },
    // {
    //   dataField: "userName",
    //   text: "Username",
    //   sort: true,
    //   // sortCaret: sortCaret,

    // },
    {
      dataField: "first_name",
      text: "Firstname",
      sort: true,
      // sortCaret: sortCaret,

    },
    {
      dataField: "last_name",
      text: "Last Name",
      sort: true,
      // sortCaret: sortCaret,

    },

    {
      dataField: "email",
      text: "Email",
      sort: true,
      // sortCaret: sortCaret,

    },
    {
      dataField: "contact",
      text: "Contact number ",
      sort: true,
      // sortCaret: sortCaret,

    },
    {
      dataField: "address",
      text: "Home address",
      sort: true,
      // sortCaret: sortCaret,

    },
    {
      dataField: "emergency_contact",
      text: "Emergency contact info",
      sort: true,
      // sortCaret: sortCaret,

    },
    {
      dataField: "employment_start_date",
      text: "Employment start date",
      sort: true,
      // sortCaret: sortCaret,

    },
    // {
    //   dataField: "role_name",
    //   text: "Role",
    //   sort: true,
    //   // sortCaret: sortCaret,

    // },
    {
      dataField: "action",
      text: "Actions",
      formatter: columnFormatters.ActionsColumnFormatter,
      formatExtraData: {
        openEditCustomerDialog: (item) => openEdit(item),
        openDeleteCustomerDialog: (id) => {
          setdeleteModal(true)
          setSelectedId(id)
        },
      },
      classes: "text-right pr-0",
      headerClasses: "text-right pr-3",
      style: {
        minWidth: "100px",
      },
    },
  ];





  const openEdit = (item) => {
    setEditItem(item)
    seteditModal(true)
    setaddModal(true)
  }


  const options = {
    custom: true,
    totalSize: 10,
    sizePerPageList: uiHelpers.sizePerPageList,
    sizePerPage: 3,
    page: 1,
  };




  const saveRole = values => {
    // console.log(values)
    let url = editModal ? `admin/users/${selectedObj.id}?_method=PUT` : 'admin/users'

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
          if (Array.isArray(data.metadata.message)) {
            Object.values(data.metadata.message).map(msg => {
              toast.error(msg)
            })
          } else {
            toast.error(data.metadata.message)
          }


        }

      }).catch(err => {
        console.log(err);
      })
  }





  //updating query params for pagination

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

  //end   


  const init_values = {
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    contact: '',
    address: '',
    emergency_contact: '',
    employment_start_date: '',
    role_name: '2022-10-20'
  }

  return (
    <>
      {loading ? <LinearProgress /> : null}
      <Card>

        <>

          <CardHeader title="Users List">
            <CardHeaderToolbar>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  seteditModal(false)
                  setaddModal(true)
                }}
              >
                New User
              </button>
            </CardHeaderToolbar>
          </CardHeader>
          <CardBody>
            {/* <CustomersFilter />
            {customersUIProps.ids.length > 0 && <CustomersGrouping />}
            <CustomersTable /> */}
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
                        data={brands}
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
          </CardBody>
        </>
      </Card>
      <Modal
        size="lg"
        show={addModal}
      >
        <Modal.Header><h4>
          {editModal ? 'Edit User' : 'Add New User'}
        </h4></Modal.Header>
        <AddUser
          customer={init_values}
          editItem={editModal ? editItem : ''}
          isEdit={editModal ? true : false}
          saveCustomer={values => saveRole(values)}
          onHide={() => setaddModal(false)}
        />
      </Modal>
      {/* <DeleteModel
        onHide={() => setdeleteModal(false)}
        show={deleteModal}
        reload={getAllBrands}
        title="Delete Brand"
        url={`/brands/${selectedId}`

        }
      /> */}
    </>

  );
}


// const selectRow = {
//   mode: 'checkbox',
//   clickToSelect: true,
//   selectionHeaderRenderer: ({ indeterminate, ...rest }) => (
//     <label className="checkbox checkbox-single">
//       <input

//         type="checkbox"
//         ref={(input) => {
//           if (input) input.indeterminate = indeterminate;
//         }}
//         {...rest}
//       />
//       <span />
//     </label>
//   ),
//   selectionRenderer: ({ mode, ...rest }) => (
//     <input type={mode} {...rest} />
//   )
// };