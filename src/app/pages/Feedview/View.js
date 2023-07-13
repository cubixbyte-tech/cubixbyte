import React from "react";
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
            <div className="mb-5">
              <h3>
                <strong>hllo</strong>
              </h3>
            </div>
            <div width={100}>
              <img
                src="https://media.istockphoto.com/id/1146517111/photo/taj-mahal-mausoleum-in-agra.jpg?s=612x612&w=0&k=20&c=vcIjhwUrNyjoKbGbAQ5sOcEzDUgOfCsm9ySmJ8gNeRk="
                alt=""
                style={{ width: "100%" }}
              />
            </div>
            <div>
              <p className="text-muted my-5" style={{ fontSize: "22px" }}>
                description
              </p>
            </div>
            <div className="row text-muted border my-5">
              <div className="col-6 my-5">Total Likes</div>
              <div className="col-6 my-5">Total comments</div>
            </div>
            <div>
              <h2>Comments</h2>
              <div class="comment-card">
              <img src="user-avatar.jpg" alt="User Avatar" className="avatar" />
              <div className="comment-content">
                <h3 className="username">John Doe</h3>
                <p className="comment-text">&nbsp;&nbsp;This is a great article!</p>
                <span className="timestamp">Posted on July 13, 2023</span>
              </div>
            </div>
              <hr />
              <div class="comment-card">
              <img src="user-avatar.jpg" alt="User Avatar" className="avatar" />
              <div className="comment-content">
                <h3 className="username">John Doe</h3>
                <p className="comment-text">&nbsp;&nbsp;Lorem ipsum dolor sit amet consectetur adipisicing elit. Id.</p>
                <span className="timestamp">Posted on July 13, 2023</span>
              </div>
            </div>
              <hr />
              <h5>title</h5>
              <p>
                &nbsp;&nbsp;Lorem ipsum dolor sit, amet consectetur adipisicing
                elit. Eius, excepturi.
              </p>
            </div>
           
          </div>
        </>
        {/* <FeedCard/>         */}
      </CardBody>
    </Card>
  );
}

export default View;
