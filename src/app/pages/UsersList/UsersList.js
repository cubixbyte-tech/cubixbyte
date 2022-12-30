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
import DeleteModal from "../../components/DeleteModal/DeleteModal";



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
  const [actionsLoading, setactionsLoading] = useState(false);
  const [brands, setBrands] = useState([])
  const [loading, setloading] = useState(false)
  const [editItem, setEditItem] = useState({})
  const customersUIContext = useCustomersUIContext();
  const [SelectedId, setSelectedId] = useState('')

  const [role_name, setrole_name] = useState('')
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
    {
      dataField: "id",
      text: "ID",
      sort: true,
      // sortCaret: sortCaret,

    },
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
      formatter: columnFormatters.ActionsColumnFormatter2,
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
    totalSize: brands.length,
    sizePerPageList: uiHelpers.sizePerPageList,
    sizePerPage: queryParams.pageSize,
    page: queryParams.pageNumber,
};



  const saveRole = values => {
    setactionsLoading(true)
    console.log(values.employment_start_date.getDate())
    let d = values.employment_start_date
    let ddd = `${new Date(d).getFullYear()}-${new Date(d).getMonth() + 1}-${new Date(d).getDate() - 1}`


    const fdata = {
      username: values.username,
      first_name: values.first_name,
      last_name: values.last_name,
      email: values.email,
      contact: values.contact,
      address: values.address,
      emergency_contact: values.emergency_contact,
      employment_start_date: ddd,
      role_name: role_name
    }



    // console.log(values)
    let url = editModal ? `admin/users/${selectedObj.id}?_method=PUT` : 'admin/users'

    fetch(`${baseUrl}/${url}`, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authtoken}`,
      },
      body: JSON.stringify(fdata)
    }).then(res => res.json())
      .then((data) => {
        if (data.metadata.success) {
          setaddModal(false)
          toast.success(data.metadata.message)
          setactionsLoading(false)
          getAllBrands()
        } else if (!data.metadata.success) {

          Object.values(data.metadata.message).map(msg => {
            toast.error(msg)
          })
          setactionsLoading(false)

          // if (Array.isArray(data.metadata.message)) {
          //   Object.values(data.metadata.message).map(msg => {
          //     toast.error(msg)
          //   })
          // } else {
          //   toast.error(data.metadata.message)
          // }


        }

      }).catch(err => {
        console.log(err);
        setactionsLoading(false)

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
    role_name: ''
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
          onChangeRole={(val) => setrole_name(val)}
          actionsLoading={actionsLoading}
        />
      </Modal>
      <DeleteModal
        HideModal={() => setdeleteModal(false)}
        visible={deleteModal}
        // id={SelectedId}
        method="DELETE"
        reload={getAllBrands}
        url={`${baseUrl}/admin/users/${SelectedId}`}
      />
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