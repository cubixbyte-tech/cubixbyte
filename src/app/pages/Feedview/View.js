import React from "react";

import Icon, { HeartFilled } from "@ant-design/icons";
import {
  Card,
  CardBody,
  CardHeader,
  CardHeaderToolbar,
} from "../../../_metronic/_partials/controls";
// import FeedCard from './FeedCard'

function View() {
  return (
    <Card>
      <CardHeader title="Feeds View">
        <CardHeaderToolbar></CardHeaderToolbar>
      </CardHeader>
      <CardBody>
        <>
          <div className="container">
            <div
              width={100}
              //  style={{ position: "relative" }}
            >
              <img
                src="https://media.istockphoto.com/id/1146517111/photo/taj-mahal-mausoleum-in-agra.jpg?s=612x612&w=0&k=20&c=vcIjhwUrNyjoKbGbAQ5sOcEzDUgOfCsm9ySmJ8gNeRk="
                alt=""
                style={{ width: "100%" }}
              />
            </div>
            <div
              className="card text-dark bg-light mb-3  top-50 start-80 translate-middle"
              // style={{ maxWidth: "800px", position: "absolute" ,top:"580px",right:"80px" }}
            >
              <div className="card-body d-flex justify-content-between align-items-center">
                <h3 className="card-title mb-0">Light card title</h3>
                <button
                  type="button"
                  className="btn btn-outline-light border  fs-3"
                >
                  {/* <HeartFilled /> */}
                  <strong>
                    <HeartFilled style={{ color: "red", fontSize: "29px" }} />{" "}
                    20
                  </strong>
                </button>
              </div>
              <div className="card-body pt-0">
                <p className="card-text" style={{ fontSize: "17px" }}>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                  Provident harum illo ratione repudiandae voluptates
                  architecto, rem illum nisi? In blanditiis culpa magni cum
                  fugiat tempore odit ex quos eum quidem odio repudiandae
                  deserunt, ducimus suscipit saepe illum. Natus dolorem quo
                  ipsam ipsum vitae delectus repellat, exercitationem rem
                  doloribus eveniet ea?
                </p>
                <div>
                  <h2>Comments</h2>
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
                        <h3 className="username">John Doe</h3>
                        <p
                          className="comment-text my-3"
                          style={{ fontSize: "16px" }}
                        >
                          This is a great article!
                        </p>
                        <span className="timestamp position-absolute bottom-0 end-0"style={{right:"14px"}}>
                          Posted on July 13, 2023
                        </span>
                      </div>
                    </div>
                  </div>
                  <hr />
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
                        <h3 className="username">John Doe</h3>
                        <p
                          className="comment-text my-3"
                          style={{ fontSize: "16px" }}
                        >
                          This is a great article!
                        </p>
                        <span className="timestamp position-absolute bottom-0 end-0 right-14"style={{right:"14px"}}>
                          Posted on July 13, 2023
                        </span>
                      </div>
                   
                    </div>
                   
                  </div>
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
