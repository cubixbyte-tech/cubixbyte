import React from "react";
import {
  Card,
  CardBody,
  CardHeader,
  CardHeaderToolbar,
} from "../../../_metronic/_partials/controls";
import "./todayShifts.css";
import { Avatar } from "@material-ui/core";
const TodayShifts = ({ item }) => {
  return (
    <>
      <div className="col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xxl-4">
        <Card style={{height:"430px",overFlowY:"scroll"}}>
          <>
            <CardHeader title={item.title}>
              <CardHeaderToolbar>
                <p className="todayShiftTime">
                  {!item.isHoliday && item.hide_time == "1" ? item.time : ""}
                </p>
              </CardHeaderToolbar>
            </CardHeader>
            <CardBody>
              {item?.users?.map((user) => (
                <div className="todaySubCard">
                  <div className="todayShiftUsers">
                    <Avatar
                      style={{ backgroundColor: `#${user?.color}` }}
                      alt={user?.first_name?.toUpperCase()}
                      src="#"
                    />
                    <p>
                      {user.first_name} {user.last_name}
                    </p>
                  </div>
                  <div>
                  </div>
                </div>
              ))}
            </CardBody>
          </>
        </Card>
      </div>
    </>
  );
};

export default TodayShifts;
