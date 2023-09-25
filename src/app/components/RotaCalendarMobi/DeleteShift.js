import React, { useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap'
import { toast } from 'react-hot-toast';
import { baseUrl } from '../../../services/config'
import { Button, message, Space } from 'antd';
const DeleteShift = ({
    HideModal,
    visible,
    shifts,
    reload,
    url,
    method,
    msg,
    title,
    button
}) => {
    const authToken = localStorage.getItem("userToken");
    const [loading, setLoading] = useState(false)
    const [messageApi, contextHolder] = message.useMessage();
    console.log(url)

    const warning = (res) => {
        messageApi.open({
          type: 'warning',
          content: `${res}`,
        });
      };
    const cancelSub = (e) => {
        e.preventDefault()
        setLoading(true)
        const fdata = new FormData();
        for (let i = 0; i < shifts.length; i++) {
            fdata.append(`shift_ids[${i}]`,shifts[i].id);
          }
        fetch(url, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${authToken}`,
            },
            body: fdata,
        }).then(res => res.json())
            .then((data) => {
                if (data.metadata.success) {
                    reload()
                   
                    toast.success('Deleted Successfully')
                
                    setLoading(false)
                    HideModal()
                } else if (!data.metadata.success) {
                    setLoading(false)
                    toast.error(data.metadata.message)
                } else {
                    setLoading(false)
                    toast.error('Unknown error :(')
                }
            }).catch(err => {
                setLoading(false)
                console.log(err);
            })
    }



    return (
        <>
        {contextHolder}
        <Modal
            centered
            show={visible}>
            <Modal.Header>
                <Modal.Title>{title?title:'Delete'}</Modal.Title>
            </Modal.Header>
            {
                loading ?
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 10 }}>
                        <Spinner animation='border' color='green' />
                    </div>
                    :
                    <>
                        <Modal.Body>
                            {
                                msg ? msg : 'Are you sure you want to Delete?'
                            }

                        </Modal.Body>
                        <Modal.Footer>
                            <button
                                onClick={HideModal}
                                className='btn btn-secondary'>
                                Close
                            </button>

                            <button
                                onClick={cancelSub}
                                className='btn btn-primary'>
                                {button?button:'Delete'}
                            </button>
                        </Modal.Footer>
                    </>
            }
        </Modal>
        </>
    )
}

export default DeleteShift