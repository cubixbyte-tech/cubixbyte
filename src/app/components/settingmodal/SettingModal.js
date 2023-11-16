import React, { useState, useEffect } from "react";
import { Modal } from "antd";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import Alert from "react-bootstrap/Alert";
import { baseUrl } from "../../../services/config";
import BootstrapTable from "react-bootstrap-table-next";
import * as columnFormatters from "../../modules/ECommerce/pages/customers/customers-table/column-formatters";
import SVG from "react-inlinesvg";
import { toAbsoluteUrl } from "../../../_metronic/_helpers";
import * as uiHelpers from "../../../app/modules/ECommerce/pages/customers/CustomersUIHelpers";
import DeleteModal from "../../components/DeleteModal/DeleteModal";
import { PremissionChecker } from "../../../services/PremissionChecker";
import { useSelector } from "react-redux";
function SettingModal({ open, onHide, reload }) {

  const authtoken = localStorage.getItem("userToken");
  const user = useSelector((state) => state.user.user);

  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [data, setData] = useState("");
  const [SelectedId, setSelectedId] = useState("");
  const [deleteModal, setdeleteModal] = useState(false);
  const [editModal, seteditModal] = useState(false);
  const [selectedObj, setSelectedObj] = useState({});
  const [error, setError] = useState(null);


  useEffect(() => {
    getAllTitle();
  }, []);

  useEffect(() => {
    if (!open) {
      // Reset Formik values when the modal is about to open
      formik.resetForm();
    }
  }, [open]);

  const handleTitleChange = (event) => {
    formik.handleChange(event);
  };


  const columns = [
    {
      dataField: "sr_no",
      text: "Sr.No",
    },
    {
      dataField: "title",
      text: "Title",
    },
    {
      dataField: "action",
      text: "Actions",
      formatter: (cell, row) => {
        // Define a custom formatter function to render the delete icon
        return (
          <>
            {PremissionChecker(user, "shift_title.update") ? (
              <a
                className="btn btn-icon btn-light btn-hover-primary btn-sm mx-3"
                onClick={() => openEdit(row)}
              >
                <span className="svg-icon svg-icon-md svg-icon-primary">
                  <SVG
                    title="Edit title"
                    src={toAbsoluteUrl(
                      "/media/svg/icons/Communication/Write.svg"
                    )}
                  />
                </span>
              </a>
            ) : null}
            {PremissionChecker(user, "shift_title.delete") ? (
              <a
                className="btn btn-icon btn-light btn-hover-danger btn-sm"
                onClick={() => opendeleteModal(row.id)}
              >
                <span className="svg-icon svg-icon-md svg-icon-danger">
                  <SVG
                    title="Delete title"
                    src={toAbsoluteUrl("/media/svg/icons/General/Trash.svg")}
                  />
                </span>
              </a>
            ) : null}
          </>
        );
      },
      // formatter: columnFormatters.RolesFormatter,
      // formatExtraData: {
      //   // user: user,
      //   // attachPermissions: (item, i) => openAttachModal(item, i),
      //   // openEditCustomerDialog: (item) => openEdit(item),

      //    openDeleteCustomerDialog: (id) => opendeleteModal(id),
      // },
      classes: "text-right pr-0",
      headerClasses: "text-right pr-3",
      style: {
        minWidth: "100px",
      },
    },
  ];
  const openEdit = (item) => {
    formik.setValues({
      title: item.title,
    });
    setSelectedObj(item);
    seteditModal(true);
  };
  const opendeleteModal = (id) => {
    setSelectedId(id);
    setdeleteModal(true);
  };

  const getAllTitle = () => {
    // setloading(true);
    fetch(`${baseUrl}/mgmt/shift-titles`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())

      .then((data) => {
        // setloading(false);
        console.log("title list", data.payload);
        let newTitle = data.payload;
        data.payload.map((item, i) => {
          // item["isLoading"] = false;
          item["sr_no"] = i + 1;
          newTitle[i] = item;
        });
        console.log("ne", newTitle);
        setData(newTitle);
      })
      .catch((err) => {
        // setloading(false);
        console.log(err);
      });
  };
  const TitleSchema = Yup.object().shape({
    title: Yup.string().required("Title is Required"),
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
  const resetFormValues = () => {
    formik.resetForm();
  };
  const formik = useFormik({
    initialValues: {
      title: editModal ? selectedObj.title : "",
    },
    validationSchema: TitleSchema,
    onSubmit: (values, { setStatus, setSubmitting, resetForm }) => {
     if(!editModal){
      if (!PremissionChecker(user, "shift_title.create")) {
        toast.error("You Dont Have Premission To Create Shift Titile");
        return;
      }
     }
      setLoading(true);
      setError(null);

      const dataToSend = {
        title: values.title,
      };

      let url = editModal
        ? `mgmt/shift-titles/${selectedObj.id}?_method=PUT`
        : "mgmt/shift-titles";
      setTimeout(() => {
        fetch(`${baseUrl}/${url}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authtoken}`,
          },
          body: JSON.stringify(dataToSend),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.metadata.success) {
              toast.success(data.metadata.message);
              getAllTitle();
              // setTitle('');
              reload();
              seteditModal(false);
              setError(null);
              resetForm();
            } else if (!data.metadata.success) {
              Object.values(data.metadata.message).map((msg) => {
                toast.error(msg);
              });
            }
          })
          .catch((err) => {
            console.error(err);
            toast.error("An error occurred while processing your request.");
          })
          .finally(() => {
            setLoading(false);
          });
      }, 1000);
    },
  });

  return (
    <div>
      <Modal
        title={editModal ? "Edit Shift Title" : "Add New Shift Title"}
        isEdit={editModal ? true : false}
        centered
        open={open}
        okText={editModal ? "Update" : "Add "}
        onOk={() => formik.handleSubmit()}
        confirmLoading={loading}
        onCancel={onHide}
        afterClose={() => {
          console.log("Formik Values (Before Reset):", formik.values);
          resetFormValues();
          seteditModal(false);

          setTimeout(() => {
            formik.resetForm();
            console.log("Formik Values (After Reset):", formik.values);
          }, 0);
        }}
      >
        <form
          onSubmit={formik.handleSubmit}
          className="form fv-plugins-bootstrap fv-plugins-framework"
        >
          <div className="form-group fv-plugins-icon-container">
            <input
              placeholder="Title"
              type="text"
              value={formik.values.title}
              onChange={handleTitleChange}
              className={`form-control form-control-solid h-auto py-5 px-6 ${getInputClasses(
                "title"
              )}`}
              name="title"
              {...formik.getFieldProps("title")}
            />
            {formik.touched.title && formik.errors.title ? (
              <div className="fv-plugins-message-container">
                <div className="fv-help-block">{formik.errors.title}</div>
              </div>
            ) : null}
          </div>
        </form>
        <BootstrapTable
          wrapperClasses="table-responsive"
          bordered={false}
          classes="table table-head-custom table-vertical-center overflow-hidden"
          bootstrap4
          keyField="id"
          data={data}
          columns={columns}
          defaultSorted={uiHelpers.defaultSorted}
        ></BootstrapTable>
      </Modal>
      {/* <Modal
        title={editModal ? "Edit Title" : "Add New Title"}
        isEdit={editModal ? true : false}
        centered
        open={open}
        okText={editModal ? "Edit" : "Add "}
        onOk={onOk}
        afterClose={() => {
          seteditModal(false)
          setTitle('')
        }}
        confirmLoading={loading}
        onCancel={onHide}
      >
        <form className="form fv-plugins-bootstrap fv-plugins-framework">
          {/* {error ? (
            error.map((err, index) => (
              <Alert key={index} variant={'danger'}>
                {err}
              </Alert>
            ))
          ) : null} */}
      {/* <div className="form-group fv-plugins-icon-container">
            <input
              placeholder="Title"
              type="text"
              required
              value={title}
              onChange={onTitleChange}
              className={`form-control form-control-solid h-auto py-5 px-6`}
              name="title"
            />
          </div>
        </form>
        <BootstrapTable
          wrapperClasses="table-responsive"
          bordered={false}
          classes="table table-head-custom table-vertical-center overflow-hidden"
          bootstrap4
          keyField="id"
          data={data}
          columns={columns}
          defaultSorted={uiHelpers.defaultSorted}
        ></BootstrapTable>
      </Modal>  */}
      <DeleteModal
        HideModal={() => setdeleteModal(false)}
        visible={deleteModal}
        // id={SelectedId}
        method="DELETE"
        reload={getAllTitle}
        url={`${baseUrl}/mgmt/shift-titles/${SelectedId}`}
      />
    </div>
  );
}

export default SettingModal;
