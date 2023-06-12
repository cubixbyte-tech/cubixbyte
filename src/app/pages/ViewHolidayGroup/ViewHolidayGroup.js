import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Card, CardBody, CardHeader, CardHeaderToolbar } from '../../../_metronic/_partials/controls'
import { HolidayTypeModel } from '../HolidayTypes/HolidayTypeModel'
import { Modal, Table } from 'react-bootstrap'
import { baseUrl } from '../../../services/config'
import './styles.css'
const ViewHolidayGroup = () => {

    const params = useParams()

    console.log(params)

    const { id, groupname } = params


    const authtoken = localStorage.getItem("userToken");
    const [addModal, setaddModal] = useState(false);
    const [deleteModal, setdeleteModal] = useState(false);
    const [editItem, setEditItem] = useState({});
    const [editModal, seteditModal] = useState(false);
    const [loading, setloading] = useState(false)
    const [usersList, setUsersList] = useState([])


    useEffect(() => {
        getInfo()
    }, [])



    const getInfo = () => {
        fetch(`${baseUrl}/mgmt/leave-groups/${id}/assigned-users`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${authtoken}`,

            }
        }).then(res => res.json())
            .then((data) => {
                setUsersList(data.payload)
            }).catch(err => {
                console.log(err)
            })
    }








    return (
        <>
            <Card>
                <CardHeader title={groupname}>
                    <CardHeaderToolbar>
                        {/* <button
                            type="button"
                            className="btn btn-primary mx-2"
                            onClick={() => {
                                setaddModal(true)
                            }}
                        >
                            New Leave Type
                        </button> */}
                    </CardHeaderToolbar>
                </CardHeader>
                <CardBody>
                    <Table className='tbl'>
                        <thead>
                            <tr>
                                <th>User Name</th>
                                <th>Email</th>
                                <th>Contact</th>
                                <th>Address</th>
                                <th>Remaining Leaves</th>
                                {/* <th></th> */}
                            </tr>
                        </thead>
                        <tbody>
                            {
                                usersList.map(user => (
                                    <tr>
                                        <td>{user.username}</td>
                                        <td>{user.email}</td>
                                        <td>{user.contact}</td>
                                        <td>{user.address}</td>
                                        <td>{user.remaining_leaves}</td>
                                        
                                    </tr>
                                ))
                            }

                        </tbody>
                    </Table>
                </CardBody>
            </Card>

            <Modal
                show={addModal}
            >
                <Modal.Header><h4>
                    {editModal ? 'Edit Holiday Type' : 'Holiday Type'}
                </h4></Modal.Header>
                <HolidayTypeModel
                    editItem={editModal ? editItem : ""}
                    // reload={getHoliDaysTypes}
                    id={params.id}
                    isEdit={editModal ? true : false}
                    saveCustomer={values => console.log(values)}
                    onHide={() => setaddModal(false)}
                />
            </Modal>

        </>
    )
}

export default ViewHolidayGroup