// please be familiar with react-bootstrap-table-next column formaters
// https://react-bootstrap-table.github.io/react-bootstrap-table2/storybook/index.html?selectedKind=Work%20on%20Columns&selectedStory=Column%20Formatter&full=0&addons=1&stories=1&panelRight=0&addonPanel=storybook%2Factions%2Factions-panel
/* eslint-disable no-script-url,jsx-a11y/anchor-is-valid */
import React from "react";
import SVG from "react-inlinesvg";
import { toAbsoluteUrl } from "../../../../../../../_metronic/_helpers";
import { OverlayTrigger, Spinner, Tooltip } from "react-bootstrap";

export function LeaveActionsColumnFormatter(
  cellContent,
  row,
  rowIndex,
  { attachPermissions, openEditCustomerDialog, openRestore, openDelete,goToViewHoliday }
) {


  //console.log('ye row', row)

  return (
    <>
      {/* <OverlayTrigger
        overlay={<Tooltip id="products-edit-tooltip">Restore User</Tooltip>}
      > */}
        <a
          className="btn btn-icon btn-light btn-hover-danger btn-sm"
          onClick={() => openRestore(row)}
        >
          <span className="svg-icon svg-icon-md svg-icon-primary">
            <SVG 
            title="Restore User" src={toAbsoluteUrl("/media/svg/icons/Text/Redo.svg")} />
          </span>
        </a>
      {/* </OverlayTrigger> */}
      {/* <OverlayTrigger
        overlay={<Tooltip id="products-edit-tooltip">Delete Permanently</Tooltip>}
      > */}
        <a
          className="btn btn-icon btn-light btn-hover-danger btn-sm ml-2"
          onClick={() => openDelete(row)}
        >
          <span className="svg-icon svg-icon-md svg-icon-danger">
            <SVG 
            title="Delete Permanently" src={toAbsoluteUrl("/media/svg/icons/General/Trash.svg")} />
          </span>
        </a>
        <>
        {/* {PremissionChecker(user, "leave_application.show") ? ( */}
          {/* <OverlayTrigger
            overlay={<Tooltip id="products-edit-tooltip">View Holidays</Tooltip>}
          > */}
            <a
              className="btn btn-icon btn-light btn-hover-info btn-sm ml-3"
              onClick={() => goToViewHoliday(row)}
            >
              <span className="svg-icon svg-icon-md svg-icon-info">
                <SVG
              title="View Holidays"
                src={toAbsoluteUrl("/media/svg/icons/Devices/Display2.svg")} />
              </span>
            </a>
          {/* </OverlayTrigger> */}
        {/* ) : null} */}
      </>
      {/* </OverlayTrigger> */}
    </>
  );
}
