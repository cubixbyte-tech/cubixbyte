import React from "react";

import Icon, { HeartFilled } from "@ant-design/icons";
import {
  Card,
  CardBody,
  CardHeader,
  CardHeaderToolbar,
} from "../../../_metronic/_partials/controls";
// import FeedCard from './FeedCard'

function View(props) {
  const data = props?.location?.state?.item;
  console.log(data)
  const dateChnage=(inputDate)=>{
    const date = new Date(inputDate);
    const day = date.getDate();
    const month = date.getMonth() + 1; 
    const year = date.getFullYear() % 100; 
    const formattedDay = day.toString().padStart(2, "0");
    const formattedMonth = month.toString().padStart(2, "0");
    const formattedYear = year.toString().padStart(2, "0");
    
    const convertedDate = `${formattedDay}/${formattedMonth}/${formattedYear}`;
    
   return convertedDate
    
  }
  return (
    <Card>
      <CardHeader>
        <CardHeaderToolbar></CardHeaderToolbar>
      </CardHeader>
      <CardBody>
        <>
          <div className="container">
            <div
              width={100}
              //  style={{ position: "relative" }}
            >
             { data?.file?.type.split('/')[0]=="image"?
              <img
                src={data?.file?.url}
                alt=""
                style={{ width: "100%" }}
              />:
              <video  src={ data.file?.url} controls style={{width:"100%"}}/>
              }
            </div>
            <div
              className="card text-dark bg-light mb-3  top-50 start-80 translate-middle"
              // style={{ maxWidth: "800px", position: "absolute" ,top:"580px",right:"80px" }}
            >
              <div className="card-body d-flex justify-content-between align-items-center">
                <h3 className="card-title mb-0">{data?.title}</h3>
                <button
                  type="button"
                  className="btn btn-outline-light border  fs-3"
                >
                  {/* <HeartFilled /> */}
                  <strong>
                    <HeartFilled style={{ color: "red", fontSize: "29px" }} />{" "}
                    {data?.likes}
                  </strong>
                </button>
              </div>
              <div className="card-body pt-0">
                <p className="card-text" style={{ fontSize: "17px" }}>
                 {data?.description}
                </p>
                <div>
                  <h2>Comments</h2>
                 {
                  data.comments &&
                   data.comments.map((item)=>(
                  <>
                    <div className="comment-card border bg-white position-relative p-3">
                    <div className="d-flex align-items-start bg-white p-3">
                      <img
                        src="https://media.istockphoto.com/id/1146517111/photo/taj-mahal-mausoleum-in-agra.jpg?s=612x612&w=0&k=20&c=vcIjhwUrNyjoKbGbAQ5sOcEzDUgOfCsm9ySmJ8gNeRk="
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "50%",
                          marginRight: "10px",
                        }} 
                        alt="User Avatar"
                        className="avatar"
                      />
                      <div>
                        <h3 className="username">{item.user}</h3>
                        <p
                          className="comment-text my-3"
                          style={{ fontSize: "16px" }}
                        >
                          {item.comment}
                        </p>
                        <span className="timestamp position-absolute bottom-0 end-0"style={{right:"14px"}}>
                          Posted on {dateChnage(item.time_stamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                    <hr />
                  </>
                   ))
                 }
             
                  <hr />
                </div>
              </div>
            </div>
          </div>
        </>
        {/* <FeedCard/>         */}
      </CardBody>
    </Card>
  );
}

export default View;
