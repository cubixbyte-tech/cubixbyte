import React, { useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap'
import { toast } from 'react-hot-toast';
import Select from 'react-select';
const AssignRoleModal = ({
    HideModal,
    visible,
    selectedItem,
    data
}) => {
    const authToken = localStorage.getItem("userToken");
    const [loading, setLoading] = useState(false)
   const [selectedItems,setSelectedItems]=useState([])



    return (
        <>
        <Modal
          
            show={visible}>
            <Modal.Header>
                <Modal.Title>{selectedItem.name}</Modal.Title>
            </Modal.Header>
       
                    {/* <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 10 }}>
                        <Spinner animation='border' color='green' />
                    </div> */}
                
                    <>
                        <Modal.Body>
                        <div className="col-md-12">
                                            <label><b>Select Roles</b> <span style={{ color: "red" }}>*</span></label>
                                            <Select
                                            style={{width:"100%"}}
    // defaultValue={selectIds}
    options={data}
    isMulti
    onChange={(e) => setSelectedItems(e)}
  />

                                        </div>

                        </Modal.Body>
                        <Modal.Footer>
                            <button
                                onClick={HideModal}
                                className='btn btn-danger'>
                                Close
                            </button>

                            <button
                                // onClick={cancelSub}
                                className='btn btn-primary'>
                                Save
                            </button>
                        </Modal.Footer>
                    </>
    
        </Modal>
        </>
    )
}

export default AssignRoleModal