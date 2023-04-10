import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  CardHeaderToolbar,
} from "../../../_metronic/_partials/controls";

import { Modal, Spinner } from "react-bootstrap";

import LinearProgress from "@material-ui/core/LinearProgress";
import Addannouncement from "./Addannouncement";

export function Announcement() {


  const [addModal, setaddModal] = useState(false);

  const [editModal, seteditModal] = useState(false);
  const [loading, setloading] = useState(false);


  const [selectedId, setSelectedId] = useState("");
  const [editItem, setEditItem] = useState({});



  const openEdit = (item) => {
    setEditItem(item);
    seteditModal(true);
    setaddModal(true);
  };

  return (
    <>
      {loading ? <LinearProgress /> : null}
      <Card>
        <>
          <CardHeader title="Announcements">
            <CardHeaderToolbar>
              <button
                type="button"
                className="btn btn-primary mx-2"
                onClick={() => {
                  seteditModal(false);
                  setaddModal(true);
                }}
              >
                New Announcement
              </button>
            </CardHeaderToolbar>
          </CardHeader>
          <CardBody>

          </CardBody>
        </>
      </Card>
      <Modal
        animation={true}
        show={addModal}>
        <Modal.Header>
          <h4>{editModal ? "Edit Announcements" : "Add New Announcements"}</h4>
        </Modal.Header>
        <Addannouncement
        // editItem={editModal ? editItem : ""}
        // isEdit={editModal ? true : false}
        // saveCustomer={(values) => console.log(values)}
        // onHide={() => setaddModal(false)}
        />
        <Modal.Footer>
          <button onClick={() => setaddModal(false)} className="btn btn-danger">Cancel</button>
          <button className="btn btn-success">Add</button>
        </Modal.Footer>
      </Modal>

    </>
  );
}
