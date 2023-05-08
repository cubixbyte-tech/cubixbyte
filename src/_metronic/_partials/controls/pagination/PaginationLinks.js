/* eslint-disable no-script-url,jsx-a11y/anchor-is-valid */
import React, { useEffect } from "react";
import { getPages, getPagesCount } from "../../../_helpers";

export function PaginationLinks({ paginationProps,updatingQueryParams }) {
  const { totalSize, sizePerPage, page, paginationSize } = paginationProps;
  // useEffect(() => {
  //  if(sizePerPage==3){
  //    const total=totalSize/3
  // let pagecount=   getPagesCount(totalSize, sizePerPage)
  // if(totalSize%3==0){
  //   changer(paginationProps)
  // }else{
  //   gamechanger(paginationProps)
  // }
  //  }
  //  if(totalSize%5==0){
  //    const total=totalSize/5
  // let pagecount=   getPagesCount(totalSize, sizePerPage)
  // if(total==pagecount){
  //   changer(paginationProps)
  // }
  //  }
  //  if(totalSize%10==0){
  //    const total=totalSize/10
  // let pagecount=   getPagesCount(totalSize, sizePerPage)
  // if(total==pagecount){
  //   changer(paginationProps)
  // }
  //  }

  //  console.log(totalSize)
  //  console.log(getPagesCount(totalSize, sizePerPage))
  // }, [totalSize])
  useEffect(() => {
    lastgamechanger(paginationProps)
  }, [totalSize])
  
  
  const pagesCount = getPagesCount(totalSize, sizePerPage);
  const pages = getPages(page, pagesCount, paginationSize);
  const handleFirstPage = ({ onPageChange }) => {
    onPageChange(1);
    updatingQueryParams(1)

  };

  const handlePrevPage = ({ page, onPageChange }) => {
    if(page>1){
      onPageChange(page - 1);
      updatingQueryParams(page - 1)

    }
  };

  const handleNextPage = ({ page, onPageChange }) => {
    if (page < pagesCount) {
      onPageChange(page + 1);
      updatingQueryParams(page + 1)
    }
  };

  const handleLastPage = ({ onPageChange }) => {
    onPageChange(pagesCount);
      updatingQueryParams(pagesCount)

  };

  const handleSelectedPage = ({ onPageChange }, pageNum) => {
    onPageChange(pageNum);
      updatingQueryParams(pageNum)

  };
 function changer({ page, onPageChange}) {
  if(page>1){
    onPageChange(page - 1);
    updatingQueryParams(page - 1)

  }
 }
 function gamechanger({ onPageChange }) {
  onPageChange(pagesCount);
  updatingQueryParams(pagesCount)
 }
 function lastgamechanger({ onPageChange }) {
  onPageChange(pagesCount);
  updatingQueryParams(pagesCount)
 }

  const disabledClass = pagesCount > 1 ? "" : "disabled";
  return (
    <>
      {pagesCount < 2 && <></>}
      {pagesCount > 1 && (
        <>
          <div className={`d-flex flex-wrap py-2 mr-3 ${disabledClass}`}>
            <a
              onClick={() => handleFirstPage(paginationProps)}
              className="btn btn-icon btn-sm btn-light btn-hover-primary mr-2 my-1"
            >
              <i className="ki ki-bold-double-arrow-back icon-xs" />
            </a>
            <a
              onClick={() =>handlePrevPage(paginationProps)}
              className="btn btn-icon btn-sm btn-light btn-hover-primary mr-2 my-1"
            >
              <i className="ki ki-bold-arrow-back icon-xs" />
            </a>

            {page > 1 && (
              <a className="btn btn-icon btn-sm border-0 btn-hover-primary mr-2 my-1">
                ...
              </a>
            )}
            {pages.map((p) => (
              <a
                key={p}
                onClick={() => handleSelectedPage(paginationProps, p)}
                className={`btn btn-icon btn-sm border-0 btn-light ${
                  page === p ? " btn-hover-primary active" : ""
                } mr-2 my-1`}
              >
                {p}
              </a>
            ))}
            {page < pagesCount && (
              <a className="btn btn-icon btn-sm border-0 btn-hover-primary mr-2 my-1">
                ...
              </a>
            )}
            <a
              onClick={() => handleNextPage(paginationProps)}
              className="btn btn-icon btn-sm btn-light btn-hover-primary mr-2 my-1"
            >
              <i className="ki ki-bold-arrow-next icon-xs"></i>
            </a>
            <a
              onClick={() => handleLastPage(paginationProps)}
              className="btn btn-icon btn-sm btn-light btn-hover-primary mr-2 my-1"
            >
              <i className="ki ki-bold-double-arrow-next icon-xs"></i>
            </a>
          </div>
        </>
      )}
    </>
  );
}
