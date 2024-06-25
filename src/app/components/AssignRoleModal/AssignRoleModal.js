import React, { useEffect, useState } from "react";
import { Modal, Spinner } from "react-bootstrap";
import { toast } from "react-hot-toast";
import Select from "react-select";
import { baseUrl } from "../../../services/config";
const AssignRoleModal = ({ HideModal, visible, selectedItem, data,reload }) => {
  const authToken = localStorage.getItem("userToken");
  const [loading, setLoading] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
useEffect(() => {
    setSelectedItems(selectedItem.children)
}, [visible])

  const submit = () => {
    const getindexArray = selectedItems?.map((i) => i.value);
// console.log(selectedItems)
//   const datameker=   allRoles.filter((items)=>
//   {
//     if(getindexArray.includes(items.id)){
//         return  items;
//     }
//   }
//   )
//   console.log(datameker)
//     for(let i=0; i<datameker.length; i++){
//      const res=datameker[i].children?.some((i)=>i.id==selectedItem.id)
//      return res
//     }
    // if (getindexArray.length > 0) {
        setLoading(true)
      fetch(
        `${baseUrl}/mgmt/define-parent-roles/${selectedItem.id}/assign-children`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${authToken}`,
            "Content-type": "application/json",
          },
          body: JSON.stringify({ children_role_ids: getindexArray }),
        }
      )
        .then((res) => res.json())
        .then((data) => {
        setLoading(false)
          if (data.metadata) {
            if (data.metadata.success) {
              toast.success(data.metadata.message);
              HideModal()
              reload()
            }else if (!data.metadata.success) {
              setLoading(false)
              if (toString.call(data.metadata.message) == "[object Object]") {
                const errorMessageArray = Object.values(
                  data.metadata.message
                ).flatMap((messages) => messages);
                errorMessageArray.forEach((message) => toast.error(message));
              } else if (toString.call(data.metadata.message) == "[object Array]") {
                Object.values(data.metadata.message).map((msg) => {
                  toast.error(msg);
                });
              } else {
                toast.error(data.metadata.message);
              }
            } else {
              setLoading(false)
              toast.error(`Something went wrong`);
            }
          }
        })
        .catch((err) => {
        setLoading(false)
            console.log(err)});
    // } else {
    //   toast.error("Please select at least one role");
    // }
  };

  return (
    <>
      <Modal show={visible}>
        <Modal.Header>
          <Modal.Title>{selectedItem.name}</Modal.Title>
        </Modal.Header>

        {/* <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 10 }}>
                        <Spinner animation='border' color='green' />
                    </div> */}

        <>
          <Modal.Body>
            <div className="col-md-12">
              <label>
                <b>Select Roles</b> <span style={{ color: "red" }}>*</span>
              </label>
              <Select
                style={{ width: "100%" }}
                defaultValue={selectedItem.children}
                options={data}
                isMulti
                onChange={(e) => setSelectedItems(e)}
              />
            </div>
          </Modal.Body>
          <Modal.Footer>
            <button onClick={HideModal} className="btn btn-danger">
              Close
            </button>
{
loading ?
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 10 }}>
                        <Spinner animation='border' color='green' />
                    </div> 
                    :
                    <button
                    onClick={submit}
                    className="btn btn-primary"
                  >
                    Save
                  </button>
}
          
          </Modal.Footer>
        </>
      </Modal>
    </>
  );
};

export default AssignRoleModal;
