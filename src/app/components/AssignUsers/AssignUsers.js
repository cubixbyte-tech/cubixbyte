import React from 'react'
import { useState, useEffect } from 'react';
import { Modal, Spinner } from 'react-bootstrap'
import { toast } from 'react-hot-toast';
import { baseUrl } from '../../../services/config';
import MultipleSelect from '../common/MultipleSelect/MultipleSelect';


const AssignUsers = ({
    visible,
    reload,
    rotaId,
    setModalVisibility
}) => {


    const authtoken = localStorage.getItem("userToken");
    const [loading, setloading] = useState(false)
    const [usersList, setUsersList] = useState([])
    const [assignLoading, setAssignLoading] = useState(false)

    const [selectedUsers, setSelectedUsers] = useState([])

    useEffect(() => {
        getAllUsers()
    }, [])


    const getAllUsers = () => {
        setloading(true)
        fetch(`${baseUrl}/mgmt/users`, {
            method: "GET",
            headers: {
                // Accept: "application/json",
                // "Content-Type": "application/json",
                Authorization: `Bearer ${authtoken}`,
            },
        })
            .then((res) => res.json())

            .then((data) => {
                setloading(false)
                let arr = []
                data.payload.forEach(element => {
                    arr.push({
                        // ...element,
                        value: element.id,
                        label: element.username

                    })
                });

                setUsersList(arr)
            })
            .catch((err) => {
                setloading(false)
                console.log(err);
            });
    };




    const assignUsersToGroup = () => {

        setAssignLoading(true)
        let ids = selectedUsers.map(item => item.value)
        console.log(ids)


        let formData = new FormData()
        for (let i = 0; i < ids.length; i++) {
            formData.append("user_ids[]", ids[i]);
        }

        fetch(`${baseUrl}/mgmt/rotas/${rotaId}/assign-users`, {
            method: 'POST',
            headers: {
 
                Authorization: `Bearer ${authtoken}`,
            },
            body: formData
        }).then(res => res.json())
            .then((data) => {
                if (data.metadata.success) {
                    toast.success(data.metadata.message)
                    setAssignLoading(false)
                    setModalVisibility(false)
                } else if (data.metadata.success) {
                    Object.values(data.metadata.message).map(msg => {
                        toast.error(msg)
                        setAssignLoading(false)

                    })
                } else {
                    toast.error(`Something went wrong!`)
                    setAssignLoading(false)

                }
            }).catch(err => {
                console.log(err)
                setAssignLoading(false)

            })
    }




    return (
        <Modal
            show={visible}
            onHide={() => setModalVisibility(true)}

        >
            <Modal.Header>
                <Modal.Title>Assign Users</Modal.Title>
            </Modal.Header>

            <Modal.Body>

                {/* <Select
                    options={usersList}
                    onChange={(event)=>console.log(event)}
                    isSearchable
                    isMulti
                /> */}

                <MultipleSelect
                    options={usersList}
                    value={selectedUsers}
                    handleChange={setSelectedUsers}
                    multi={true}
                    isLoading={loading}
                />

            </Modal.Body>
            <Modal.Footer>
                {
                    assignLoading ?
                        <Spinner animation='border' />
                        :
                        <>

                            <button onClick={() => setModalVisibility(false)} className='btn btn-danger'>Cancel</button>
                            <button onClick={assignUsersToGroup} className='btn btn-primary'>Assign</button>

                        </>
                }
            </Modal.Footer>

        </Modal>
    )
}

export default AssignUsers