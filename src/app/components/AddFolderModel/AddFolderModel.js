import React, { useEffect } from 'react'
import { useState } from 'react';
import { Modal } from 'antd';
import * as Yup from "yup";
import { toast } from 'react-hot-toast';
import { baseUrl } from '../../../services/config';
import { Formik, Form, Field, ErrorMessage } from "formik";
import {
    Input,
    Select,
    DatePickerField,
} from "../../../_metronic/_partials/controls";

const AddFolderModel = ({
    onHide,
    open,
    reload,
    areaId,
    isEdit,
    selectedObject,
    title
}) => {


    console.log(selectedObject);

    const [loading, setLoading] = useState(false);

    const authtoken = localStorage.getItem("userToken");

    const CustomerEditSchema = Yup.object().shape({
        title: Yup.string().required("Title is Required"),
        icon: Yup.mixed().when('type', {
            is: 'file',
            then: Yup.mixed().required('Please select a icon'),
            otherwise: Yup.mixed()
        }),
    });

    const editinitialValues = {
        title: selectedObject.title
    }
    const addinitialValues = {
        title: '',
        icon: ''
    }

    const handleSubmit = (values, resetForm) => {
        setLoading(true)
        let url = isEdit ? `${baseUrl}/mgmt/folders/${selectedObject.id}?_method=PUT` : `${baseUrl}/mgmt/staff-areas/${areaId}/folders`


        let formdata = new FormData()

        formdata.append('title', values.title)
        formdata.append('icon', values.icon)

        fetch(url, {
            method: 'POST',
            headers: {
                // 'Content-Type': 'application/json',
                Authorization: `Bearer ${authtoken}`,
            },
            body: formdata
        }).then(res => res.json())
            .then((data) => {
                if (data.metadata.success) {
                    toast.success(data.metadata.message)
                    reload()
                    onHide()
                    resetForm()
                    setLoading(false)

                } else if (!data.metadata.success) {
                    Object.values(data.metadata.message).map(msg => {
                        toast.error(msg)
                    })
                    setLoading(false)
                } else {
                    toast.error('unknown error!')
                    setLoading(false)
                }

            }).catch(err => {
                setLoading(false)
                console.log(err)
            })

    }



    return (
        <Formik
            enableReinitialize={true}
            initialValues={isEdit != '' ? editinitialValues : addinitialValues}
            validationSchema={CustomerEditSchema}
            onSubmit={(values, { resetForm }) => {
                handleSubmit(values, resetForm);
            }}
        >
            {({ values, resetForm, setFieldValue, }) => (
                <>
                    <Modal
                        title={isEdit ? `Update ${title}` : `Add New Folder`}
                        centered
                        className='my-custom-modal'
                        open={open}
                        okText={isEdit ? "Update" : "Save"}
                        onOk={() => handleSubmit(values, resetForm)}
                        confirmLoading={loading}
                        onCancel={() => {
                            resetForm()
                            onHide()
                        }}
                    >

                        <Form className="form form-label-right">
                            <div className="form-group row">
                                {/* First Name */}
                                <div className="col-lg-12 col-md-12 col-sm-12">
                                    <div className="form-group">
                                        <label htmlFor="icon">Title:&nbsp;&nbsp;</label>
                                        <Field
                                            component={Input}
                                            placeholder="Enter Title"
                                            value={values.title}
                                            name="title"
                                        />
                                    </div>

                                </div>
                                <div className="col-lg-12 col-md-12 col-sm-12">

                                    <div className="form-group">
                                        <label htmlFor="icon">Icon:&nbsp;&nbsp;</label>
                                        <input
                                            id="icon"
                                            name="icon"
                                            type="file"
                                            className='form-control'
                                            onChange={(event) => {
                                                setFieldValue('icon', event.currentTarget.files[0]);
                                            }}
                                        />
                                        <ErrorMessage name="icon" component="div" className="text-danger" />
                                    </div>

                                </div>

                            </div>

                        </Form>



                    </Modal>
                </>
            )}
        </Formik>
    )
}

export default AddFolderModel