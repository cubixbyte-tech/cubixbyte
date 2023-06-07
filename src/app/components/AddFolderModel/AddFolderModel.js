import React, { useEffect } from 'react'
import { useState } from 'react';
import { Modal } from 'antd';
import { Field, useFormik } from "formik";
import * as Yup from "yup";
import { toast } from 'react-hot-toast';
import { baseUrl } from '../../../services/config';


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

    const enableLoading = () => {
        setLoading(true);
    };

    const disableLoading = () => {
        setLoading(false);
    };



    useEffect(() => {
        formik.setValues({
            title: title
        })
    }, [title])

    const initialValues = {
        title: isEdit ? title: '',
    };

    const LoginSchema = Yup.object().shape({
        title: Yup.string()
            .required('Folder Name is Required'),
    });


    const formik = useFormik({
        initialValues,
        validationSchema: LoginSchema,
        onSubmit: (values, { setStatus, setSubmitting, resetForm }) => {
            enableLoading();

            let url = isEdit ? `${baseUrl}/mgmt/folders/${selectedObject.id}?_method=PUT` : `${baseUrl}/mgmt/staff-areas/${areaId}/folders`
            fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${authtoken}`,
                },
                body: JSON.stringify(values)
            }).then(res => res.json())
                .then((data) => {
                    if (data.metadata.success) {
                        toast.success(data.metadata.message)
                        disableLoading()
                        reload()
                        onHide()
                        resetForm()
                    } else if (!data.metadata.success) {
                        Object.values(data.metadata.message).map(msg => {
                            toast.error(msg)
                        })
                        disableLoading()

                    } else {
                        toast.error('unknown error!')
                        disableLoading()

                    }

                }).catch(err => {
                    disableLoading()

                    console.log(err)
                })


        },
    });


    const getInputClasses = (fieldname) => {
        if (formik.touched[fieldname] && formik.errors[fieldname]) {
            return "is-invalid";
        }

        if (formik.touched[fieldname] && !formik.errors[fieldname]) {
            return "is-valid";
        }

        return "";
    };


    return (
        <Modal
            title={isEdit ? `Update ${title}` : `Add New Folder`}
            centered
            open={open}
            okText={"Save"}
            onOk={() => formik.handleSubmit()}
            confirmLoading={loading}
            onCancel={() => {
                onHide()
            }}
        >
            <form
                onSubmit={formik.handleSubmit}
                className="form fv-plugins-bootstrap fv-plugins-framework"
            >
                <div className="form-group fv-plugins-icon-container">
                    <input
                        placeholder="Folder Name"
                        value={initialValues.title}
                        type="text"
                        className={`form-control form-control-solid h-auto py-5 px-6 ${getInputClasses(
                            "title"
                        )}`}
                        name="title"
                        // value={formik.values.name}
                        {...formik.getFieldProps("title")}
                    />
                    {formik.touched.title && formik.errors.title ? (
                        <div className="fv-plugins-message-container">
                            <div className="fv-help-block">{formik.errors.title}</div>
                        </div>
                    ) : null}


                </div>

            </form>

        </Modal>
    )
}

export default AddFolderModel