import React from 'react'
import BootstrapTable from "react-bootstrap-table-next";
import paginationFactory, {
  PaginationProvider,

} from "react-bootstrap-table2-paginator";
import filterFactory, { textFilter } from 'react-bootstrap-table2-filter'
import * as columnFormatters from "../../modules/ECommerce/pages/customers/customers-table/column-formatters";
import * as uiHelpers from "../../../app/modules/ECommerce/pages/customers/CustomersUIHelpers";
import { Pagination } from '../../../../src/_metronic/_partials/controls'
import { useCustomersUIContext } from "../../modules/ECommerce/pages/customers/CustomersUIContext";
import {
    Card,
    CardBody,
    CardHeader,
    CardHeaderToolbar,
  } from "../../../_metronic/_partials/controls";
import { useState } from 'react';
const ClockDetails = () => {
    const dummy=[
       {
        date:"2022-4-01",
        start:"9:00 Am",
        End:"6:00 Pm",
        hours:"9 hours"
       },
       {
        date:"2022-4-02",
        start:"9:00 Am",
        End:"6:00 Pm",
        hours:"9 hours"
       },
       {
        date:"2022-4-03",
        start:"9:01 Am",
        End:"6:00 Pm",
        hours:"8 hours and 59min"
       },
       {
        date:"2022-4-04",
        start:"9:20 Am",
        End:"6:00 Pm",
        hours:"8 hours and 40min"
       },
       {
        date:"2022-4-05",
        start:"9:00 Am",
        End:"6:00 Pm",
        hours:"9 hours"
       },
       {
        date:"2022-4-06",
        start:"9:30 Am",
        End:"6:00 Pm",
        hours:"9 hours and 30min"
       }
    ]
    const initialFilter = {
        pageNumber: 1,
        pageSize: 10,
      };
    const [queryParams, setQueryParamsBase] = useState(initialFilter);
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
    const options = {
        custom: true,
        totalSize: dummy.length,
        sizePerPageList: uiHelpers.sizePerPageList,
        sizePerPage: queryParams.pageSize,
        page: queryParams.pageNumber,
      };
    
    const [loading,setLoading]=useState(false)
 
    const columns = [

  
    
        {
          dataField: "date",
          text: "Date",
          sort: true,
          // sortCaret: sortCaret,
    
        },
        {
          dataField: "start",
          text: "Start Time",
          sort: true,
          // sortCaret: sortCaret,
    
        },
        {
          dataField: "End",
          text: "Finsh Time",
          sort: true,
          // sortCaret: sortCaret,
    
        },
        {
          dataField: "hours",
          text: "Total Hours",
          sort: true,
          // sortCaret: sortCaret,
    
        },
  
    
      ];
  return (
 <>
  <Card>

<CardHeader title="Ali Zafar">
  <CardHeaderToolbar>
   
  </CardHeaderToolbar>
</CardHeader>
<CardBody>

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
                        data={dummy}
                        columns={columns}
                        defaultSorted={uiHelpers.defaultSorted}
                        {...paginationTableProps}
                        filter={filterFactory()}
                      ></BootstrapTable>
                    </Pagination>
                    {/* )} */}
                  </>
                );
              }}
            </PaginationProvider>
</CardBody>
</Card>
 </>
  )
}

export default ClockDetails