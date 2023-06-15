// please be familiar with react-bootstrap-table-next column formaters
// https://react-bootstrap-table.github.io/react-bootstrap-table2/storybook/index.html?selectedKind=Work%20on%20Columns&selectedStory=Column%20Formatter&full=0&addons=1&stories=1&panelRight=0&addonPanel=storybook%2Factions%2Factions-panel
/* eslint-disable no-script-url,jsx-a11y/anchor-is-valid */
import React from "react";
import SVG from "react-inlinesvg";
import { toAbsoluteUrl } from "../../../../../../../_metronic/_helpers";
import { PremissionChecker } from "../../../../../../../services/PremissionChecker";
import { useSelector } from "react-redux";

export function UserFormatter(
  cellContent,
  row,
  rowIndex,
  { attachPermissions, openEditCustomerDialog, goToViewHoliday, openDeleteCustomerDialog, user }
) {



  console.log('console krwa dain', user);
  // const user = useSelector(state => state.user.user)


  return (
    <>
      {/* <a
        title="Attach Permissions"
        className="btn btn-icon btn-light btn-hover-primary btn-sm mx-3"
        onClick={() => attachPermissions(row)}
      >
        <span className="svg-icon svg-icon-md svg-icon-primary">
          <SVG
            src={toAbsoluteUrl("/media/svg/icons/General/Attachment1.svg")}
          />
        </span>
      </a> */}
      {PremissionChecker(user, "user.update") ? (
        <a
          title="Edit customer"
          className="btn btn-icon btn-light btn-hover-primary btn-sm mx-3"
          onClick={() => openEditCustomerDialog(row)}
        >
          <span className="svg-icon svg-icon-md svg-icon-primary">
            <SVG
              src={toAbsoluteUrl("/media/svg/icons/Communication/Write.svg")}
            />
          </span>
        </a>
      ) : null}
      <> </>
      {PremissionChecker(user, "user.delete") ? (
        <a
          title="Delete customer"
          className="btn btn-icon btn-light btn-hover-danger btn-sm"
          onClick={() => openDeleteCustomerDialog(row.id)}
        >
          <span className="svg-icon svg-icon-md svg-icon-danger">
            <SVG src={toAbsoluteUrl("/media/svg/icons/General/Trash.svg")} />
          </span>
        </a>
      ) : null}
      <>
        {PremissionChecker(user, "leave_application.show") ? (
          <a
            title="Delete customer"
            className="btn btn-icon btn-light btn-hover-info btn-sm ml-3"
            onClick={() => goToViewHoliday(row.id)}
          >
            <span className="svg-icon svg-icon-md svg-icon-info">
              <SVG src={toAbsoluteUrl("/media/svg/icons/Devices/Display2.svg")} />
            </span>
          </a>
        ) : null}
      </>
    </>
  );
}
