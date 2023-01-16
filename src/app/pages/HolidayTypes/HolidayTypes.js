import React, { useMemo, useState } from "react";
import BootstrapTable from "react-bootstrap-table-next";
import paginationFactory, {
    PaginationProvider,
  } from "react-bootstrap-table2-paginator";
import {
    Card,
    CardBody,
    CardHeader,
    CardHeaderToolbar,
} from "../../../_metronic/_partials/controls";
import { useCustomersUIContext } from "../../modules/ECommerce/pages/customers/CustomersUIContext";
import * as columnFormatters from "../../modules/ECommerce/pages/customers/customers-table/column-formatters";
import * as uiHelpers from "../../modules/ECommerce/pages/customers/CustomersUIHelpers";
import {Pagination} from '../../../_metronic/_partials/controls'
import { Modal } from "react-bootstrap";
import { HolidayTypeModel } from "./HolidayTypeModel";
import { useHistory, useParams } from "react-router-dom";
import { useEffect } from "react";
import { LinearProgress } from "@material-ui/core";
import { debounce } from "lodash";
import { baseUrl } from "../../../services/config";
import DeleteModal from "../../components/DeleteModal/DeleteModal";

export function HolidayTypes() {
    const authtoken = localStorage.getItem("userToken");
    const [addModal, setaddModal] = useState(false);
    const [deleteModal, setdeleteModal] = useState(false);
    const [editItem, setEditItem] = useState({});
    const [editModal, seteditModal] = useState(false);
    const [loading,setloading]=useState(false)
    const [list,setList]=useState([])
    const [selectedId,setSelectedId]=useState("")
      ////for pagination
  const initialFilter = {
    pageNumber: 1,
    pageSize: 10,
  };

  const [queryParams, setQueryParamsBase] = useState(initialFilter);
    const customersUIContext = useCustomersUIContext();
    useEffect(() => {
        getHoliDaysTypes();
      }, []);
    const param=useParams()
      const getHoliDaysTypes = () => {
        setloading(true);
        fetch(`${baseUrl}/admin/holiday-types`, {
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
            console.log("List", data.payload);
            setList(data.payload);
          })
          .catch((err) => {
            setloading(false);
            console.log(err);
          });
      };
    
    const columns = [
        {
            dataField: 'name',
            text: 'Name',

        },
        {
          dataField: 'leaves',
          text: 'Leaves'
      },
        {
            dataField: "action",
            text: "Actions",
            formatter: columnFormatters.ActionsColumnFormatter,
            formatExtraData: {
                openEditCustomerDialog: (item) => openEdit(item),
                openDeleteCustomerDialog: (id) => {
                    setdeleteModal(true);
                    setSelectedId(id);
                  },
                // openViewCustomerDialog:()=>history.push('/config-lists')
            },
            classes: "text-right pr-0",
            headerClasses: "text-right pr-3",
            style: {
                minWidth: "100px",
            },
        },
    ];

    

   

    const openEdit = (item) => {
        setEditItem(item);
        seteditModal(true)
        setaddModal(true)
    }
    const options = {
        custom: true,
        totalSize: list.length,
        sizePerPageList: uiHelpers.sizePerPageList,
        sizePerPage: queryParams.pageSize,
        page: queryParams.pageNumber,
      };
    
      const onPaginationSelectChange = () => {
        setQueryParamsBase({
          pageNumber: 1,
        });
      };
    
      const updatingQueryParams = (page) => {
        console.log(page)
        console.log("this is chus2");
        setQueryParamsBase({
          pageNumber: page,
        });
      };

      


    return (
        <>
        {loading ? <LinearProgress /> : null}
         <Card>
            <CardHeader title="Holidays Types">
                <CardHeaderToolbar>
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => {
                            seteditModal(false)
                            setaddModal(true)
                        }}
                    >
                        New Type
                    </button>
                </CardHeaderToolbar>
            </CardHeader>
        
            <CardBody>
                
                  <PaginationProvider pagination={paginationFactory(options)}>
                  {({ paginationProps, paginationTableProps }) => {
          return (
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
                    keyField='id'
                    data={list}
                    columns={columns}
                    defaultSorted={uiHelpers.defaultSorted}
                    {...paginationTableProps}
                    />
                    </Pagination>
                    );
                }}
                     </PaginationProvider>
            </CardBody>
        </Card>
        <Modal
                show={addModal}
            >
                <Modal.Header><h4>
                {editModal ? 'Edit Holiday Type' : 'Holiday Type'}
                    </h4></Modal.Header>
                <HolidayTypeModel
                  editItem={editModal ? editItem : ""}
                  reload={getHoliDaysTypes}
                  id={param.id}
                    isEdit={editModal ? true : false}
                    saveCustomer={values => console.log(values)}
                    onHide={() => setaddModal(false)}
                />
            </Modal>
            <DeleteModal
                onHide={() => setdeleteModal(false)}
                show={deleteModal}
                title="Delete Holiday Type"
                url={`/admin/holiday-types/${selectedId}`}
                reload={getHoliDaysTypes}
            />
        </>
       
    );
}
