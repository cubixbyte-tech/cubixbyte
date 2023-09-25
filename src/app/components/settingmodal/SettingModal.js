import React ,{useState}from 'react'
import { Modal } from 'antd';
import { useFormik } from "formik";
import * as Yup from "yup";
import BootstrapTable from "react-bootstrap-table-next";
import * as columnFormatters from "../../modules/ECommerce/pages/customers/customers-table/column-formatters";
import * as uiHelpers from "../../../app/modules/ECommerce/pages/customers/CustomersUIHelpers";
function SettingModal({open,onHide}) {

  const [loading, setLoading] = useState(false);
  const [title,setTitle] = useState('');

  const getInputClasses = (fieldname) => {
    if (formik.touched[fieldname] && formik.errors[fieldname]) {
        return "is-invalid";
    }

    if (formik.touched[fieldname] && !formik.errors[fieldname]) {
        return "is-valid";
    }

    return "";
};
const LoginSchema = Yup.object().shape({
  title: Yup.string()
      .required('Title is Required'),
});

const initialValues = {
  title: '',
};
  const formik = useFormik({
    initialValues,
    validationSchema: LoginSchema,
     onSubmit: (values, { setStatus, setSubmitting, resetForm }) => {
      setLoading(false)
         resetForm()
         setTitle(values)
        //  fetch(`${baseUrl}/mgmt/rotas`, {
        //      method: 'POST',
        //      headers: {
        //          'Content-Type': 'application/json',
        //          Authorization: `Bearer ${authtoken}`,
        //      },
        //      body: JSON.stringify(values)
        //  }).then(res => res.json())
        //      .then((data) => {
        //          if (data.metadata.success) {
        //              toast.success(data.metadata.message)
        //              disableLoading()
        //              getRotaGroups()
        //              setModal1Open(false)
        //              resetForm()
        //          } else if (!data.metadata.success) {
        //              Object.values(data.metadata.message).map(msg => {
        //                  toast.error(msg)
        //              })
        //              disableLoading()

        //          } else {
        //              toast.error('unknown error!')
        //              disableLoading()

        //          }

        //      }).catch(err => {
        //          disableLoading()

        //          console.log(err)
        //      })


     },
});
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
    formatter: columnFormatters.RolesFormatter,
    formatExtraData: {
      // user: user,
      // attachPermissions: (item, i) => openAttachModal(item, i),
      // openEditCustomerDialog: (item) => openEdit(item),
      // openDeleteCustomerDialog: (id) => opendeleteModal(id),
    },
    classes: "text-right pr-0",
    headerClasses: "text-right pr-3",
    style: {
      minWidth: "100px",
    },
  },
];
const dummyData = [
  { sr_no: 1, title: 'Title 1' },
  { sr_no: 2, title: 'Title 2' },
  { sr_no: 3, title: 'Title 3' },
];
const onOk = () => {
  // Collect the data entered into the form fields


  // Reset the form fields
  
};

  return (
    <div>
     <Modal
                title={"Add Title"}
                centered
                open={open}
                okText={"Add"}
                 onOk={onOk()}
                confirmLoading={loading}
                onCancel={onHide}
            >
                <form
                    onSubmit={formik.handleSubmit}
                    className="form fv-plugins-bootstrap fv-plugins-framework"
                >
                    <div className="form-group fv-plugins-icon-container">
                        <input

                            placeholder="Title"
                            type="text"
                            className={`form-control form-control-solid h-auto py-5 px-6 ${getInputClasses(
                                "name"
                            )}`}
                            name="title"
                            {...formik.getFieldProps("name")}
                        />
                        {formik.touched.name && formik.errors.name ? (
                            <div className="fv-plugins-message-container">
                                <div className="fv-help-block">{formik.errors.name}</div>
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
                     data={dummyData}
                    columns={columns}
                    defaultSorted={uiHelpers.defaultSorted}
                   
                  ></BootstrapTable>

            </Modal>
          
    </div>
  )
}

export default SettingModal
