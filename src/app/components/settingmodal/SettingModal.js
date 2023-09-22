import React, { useState } from 'react';
import { Modal } from 'antd';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import BootstrapTable from 'react-bootstrap-table-next';
import * as columnFormatters from '../../modules/ECommerce/pages/customers/customers-table/column-formatters';
import * as uiHelpers from '../../../app/modules/ECommerce/pages/customers/CustomersUIHelpers';

function SettingModal({ open, onHide }) {
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState([]);
  const [formData, setFormData] = useState({ title: '' });

  const getInputClasses = (fieldname) => {
    // ... your existing code for input classes
  };

  const onOk = () => {
    // Collect the data from the form fields
    const newData = {
      sr_no: title.length + 1,
      name: formData.title,
    };

    // Update the title state by creating a new array with the new data
    setTitle([...title, newData]);

    // Reset the form data
    setFormData({ title: '' });
  };

  const LoginSchema = Yup.object().shape({
    title: Yup.string().required('Title is Required'),
  });

  const formik = useFormik({
    initialValues: { title: '' },
    validationSchema: LoginSchema,
    onSubmit: () => {
      // Handle form submission if needed
    },
  });

  const columns = [
    {
      dataField: 'sr_no',
      text: 'Sr.No',
    },
    {
      dataField: 'name',
      text: 'Role Name',
    },
    {
      dataField: 'action',
      text: 'Actions',
      formatter: columnFormatters.RolesFormatter,
      formatExtraData: {
        // ... your formatExtraData configuration
      },
      classes: 'text-right pr-0',
      headerClasses: 'text-right pr-3',
      style: {
        minWidth: '100px',
      },
    },
  ];

  return (
    <div>
      <Modal
        title={'Add Title'}
        centered
        visible={open}
        onOk={onOk}
        onCancel={onHide}
        confirmLoading={loading}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onOk();
          }}
          className="form fv-plugins-bootstrap fv-plugins-framework"
        >
          <div className="form-group fv-plugins-icon-container">
            <input
              placeholder="Title"
              type="text"
              className={`form-control form-control-solid h-auto py-5 px-6 ${getInputClasses(
                'name'
              )}`}
              name="title"
              value={formData.title}
              onChange={(e) => setFormData({ title: e.target.value })}
            />
            {formik.touched.name && formik.errors.name ? (
              <div className="fv-plugins-message-container">
                <div className="fv-help-block">{formik.errors.name}</div>
              </div>
            ) : null}
          </div>
        </form>
      </Modal>
      <BootstrapTable
        wrapperClasses="table-responsive"
        bordered={false}
        classes="table table-head-custom table-vertical-center overflow-hidden"
        bootstrap4
        keyField="sr_no"
        data={title}
        columns={columns}
        defaultSorted={uiHelpers.defaultSorted}
      ></BootstrapTable>
    </div>
  );
}

export default SettingModal;
