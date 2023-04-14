// Form is based on Formik
// Data validation is based on Yup
// Please, be familiar with article first:
// https://hackernoon.com/react-form-validation-with-formik-and-yup-8b76bda62e10
import React, { useEffect } from "react";
import { Modal } from "react-bootstrap";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { debounce } from 'lodash';
import {
    Input,
    Select,
    DatePickerField,
} from "../../../_metronic/_partials/controls";
import ReactSelect from 'react-select'
import { useState } from "react";
import { baseUrl } from "../../../services/config";

// Validation schema
const CustomerEditSchema = Yup.object().shape({

    name: Yup.string()
        .required("Name is required"),

});

export default function AddRole({
    saveCustomer,
    customer,
    actionsLoading,
    onHide,
}) {







    const [selecetedPerm, setselecetedPerm] = useState([])
    const [loading, setloading] = useState(false)
    const [list, setList] = useState([])

    const authtoken = localStorage.getItem("userToken");

    useEffect(() => {
        getPermissions()
    }, [])

    const getPermissions = () => {
        setloading(true)
        fetch(`${baseUrl}/mgmt/permissions`, {
            method: "GET",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                Authorization: `Bearer ${authtoken}`,
            },
        })
            .then((res) => res.json())

            .then((data) => {
                setloading(false)
                let arr = []
                data.payload.forEach(element => {
                    arr.push({
                        label: element.name,
                        value: element.name
                    })
                });

                console.log("List", data.payload);

                setList(arr)


            })
            .catch((err) => {
                setloading(false)
                console.log(err);
            });
    };


    const onChangePerm = (perm) => {
        console.log(perm)
    }


    const handleSubmit = debounce((values, actions) => {
        // Your API call or form submission logic here
        saveCustomer(values)
      }, 500); // Adjust the delay time (in milliseconds) as needed
      


    return (
        <>
            <Formik
                enableReinitialize={true}
                initialValues={customer}
                validationSchema={CustomerEditSchema}
                onSubmit={(values) => {
                    handleSubmit(values);
                }}
            >
                {({ handleSubmit,isSubmitting }) => (
                    <>
                        <Modal.Body className="overlay overlay-block cursor-default">
                            {actionsLoading && (
                                <div className="overlay-layer bg-transparent">
                                    <div className="spinner spinner-lg spinner-success" />
                                </div>
                            )}
                            <Form onSubmit={handleSubmit} className="form form-label-right">
                                <div className="form-group row">
                                    {/* First Name */}

                                    <div className="col-lg-12 col-md-12 col-sm-12">
                                        <label>Enter roll name</label>
                                        <Field
                                            name="name"
                                            component={Input}
                                            placeholder="Enter Role Name"
                                            maxLength={120}

                                        />

                                    </div>
                                </div>

                                <div>
                                    {/* <ReactSelect
                                        options={list}
                                        isMulti
                                        name="roles"
                                        onChange={e => onChangePerm(e)}
                                        className="basic-multi-select"
                                        classNamePrefix="select"
                                    /> */}
                                </div>

                            </Form>
                        </Modal.Body>
                        <Modal.Footer>
                            <button
                                type="button"
                                onClick={onHide}
                                className="btn btn-light btn-danger"
                            >
                                Cancel
                            </button>
                            <> </>
                            <button
                                disabled={isSubmitting}
                                type="submit"
                                // onClick={() => handleSubmit()}
                                className="btn btn-primary btn-success"
                            >
                                Save
                            </button>
                        </Modal.Footer>
                    </>
                )}
            </Formik>

        </>
    );
}
