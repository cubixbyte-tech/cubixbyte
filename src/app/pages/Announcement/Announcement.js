import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  CardHeaderToolbar,
} from "../../../../_metronic/_partials/controls";

import { Modal, Spinner } from "react-bootstrap";

import LinearProgress from "@material-ui/core/LinearProgress";

export function Announcement() {
  

  const [addModal, setaddModal] = useState(false);

  const [editModal, seteditModal] = useState(false);
  
  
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
          <CardHeader title="Brands list">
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
      <Modal show={addModal}>
        <Modal.Header>
          <h4>{editModal ? "Edit Brand" : "Add New Brand"}</h4>
        </Modal.Header>
        {/* <Addannouncement
          editItem={editModal ? editItem : ""}
          isEdit={editModal ? true : false}
          saveCustomer={(values) => console.log(values)}
          onHide={() => setaddModal(false)}
        /> */}
      </Modal>
 
    </>
  );
}
