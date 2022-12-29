// Form is based on Formik
// Data validation is based on Yup
// Please, be familiar with article first:
// https://hackernoon.com/react-form-validation-with-formik-and-yup-8b76bda62e10
import React from "react";
import { Modal } from "react-bootstrap";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import {
    Input,
    Select,
    DatePickerField,
} from "../../../_metronic/_partials/controls";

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
    return (
        <>
            <Formik
                enableReinitialize={true}
                initialValues={customer}
                validationSchema={CustomerEditSchema}
                onSubmit={(values) => {
                    saveCustomer(values);
                }}
            >
                {({ handleSubmit }) => (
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
                            </Form>
                        </Modal.Body>
                        <Modal.Footer>
                            <button
                                type="button"
                                onClick={onHide}
                                className="btn btn-light btn-elevate"
                            >
                                Cancel
                            </button>
                            <> </>
                            <button
                                type="submit"
                                onClick={() => handleSubmit()}
                                className="btn btn-primary btn-elevate"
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
