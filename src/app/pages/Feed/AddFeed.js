import React, { useState } from "react";
import { Modal } from "react-bootstrap";
import { Formik, Form, Field } from "formik";
import { baseUrl } from '../../../services/config';
import * as Yup from "yup";
// import { Input, TextArea } from "../../../_metronic/_partials/controls";
import { Input } from "./../../././../_metronic/_partials/controls";
import {TextArea} from "./../../././../_metronic/_partials/controls/forms/TextArea"
// import firebase, { database } from "firebase";
import { toast } from "react-hot-toast";
// import { serverKey } from "../../../utils/constants";

export default function AddFeed({
  saveCustomer,
  customer,
  actionsLoading,
  onHide,
  editItem,
  reload,
  users,
  currentUserData
}) {
  const authtoken = localStorage.getItem("userToken");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState("");
  const [imageShow, setImageShow] = useState("");
  const [videoShow, setVideoShow] = useState("");
  const [imageEror,setimageError]=useState(false)   
  console.log(editItem,"edits")
  const logo = `https://cdn-icons-png.flaticon.com/512/3772/3772243.png`;
  const CustomerEditSchema = Yup.object().shape({
    title: Yup.string().required("Title is required"),
    description: Yup.string().required("Description is required"),
  });
  const editinitialValues = {
    title: editItem.title,
    description: editItem.description,
  };
  const addinitialValues = {
    title: "",
    description: "",
  };

  const handleSubmit = (values) => {
    if(image==""){
      setimageError(true)
      return
    }
    const fdata = new FormData();
fdata.append(`title`,values.title);
fdata.append(`description`,values.description);
if(image){
  fdata.append('file',image);
}


    setLoading(true)
    const addUrl='mgmt/feeds'
    const editUrl=`mgmt/feeds/${editItem.id}?_method=PUT`
    fetch(`${baseUrl}/${editItem?editUrl:addUrl}`, {
      method: 'POST',
      
      headers: {
        // 'Accept': 'application/json, text/plain, */*',
        // 'Content-Type': 'application/json',
         Authorization: `Bearer ${authtoken}`,
      },
      body: fdata
    }).then(res => res.json())
      .then((data) => {
        console.log(data)
        setLoading(false)

        if (data.metadata.success) {
          toast.success(data.metadata.message)
          setLoading(false)
          reload()
          onHide()
        } else if (!data.metadata.success) {
          Object.values(data.metadata.success).map((msg) => {
            toast.error(msg)
          setLoading(false)
          })
        }
      }).catch(err => {
        console.log(err)
        setLoading(false)
      })
  }
 const  previewFunc=(file)=>{
  const splitter=file?.type.split('/')
  if(splitter[0]=="image"){
    setImageShow(URL.createObjectURL(file));
    setVideoShow("")
  }else{
    setVideoShow(URL.createObjectURL(file));
    setImageShow("")
  }
 }
console.log(image)
  return (
    <>
      <Formik
        enableReinitialize={true}
        initialValues={editItem != "" ? editinitialValues : addinitialValues}
        validationSchema={CustomerEditSchema}
        onSubmit={(values) => {
          // editItem ? editHandler(values) :
           handleSubmit(values);
        }}
      >
        {({ values }) => (
          <>
            <Form className="form form-label-right">
              <Modal.Body className="overlay overlay-block cursor-default pt-0 pb-0">
                {actionsLoading && (
                  <div className="overlay-layer bg-transparent">
                    <div className="spinner spinner-lg spinner-success" />
                  </div>
                )}
                <div className="form-group row">
                  <div className="col-lg-12 col-md-12 col-sm-12">
                    <label>Enter Title</label>
                    <Field
                      component={Input}
                      placeholder="Enter title"
                      value={values.title}
                      name="title"
                    />
                  </div>
                </div>

                <div className="form-group row">
                  <div className="col-lg-12 col-md-12 col-sm-12">
                    <label>Enter Description</label>
                    <Field
                      style={{ height: "8rem" }}
                      value={values.description}
                      name="description"
                       component={TextArea}
                      placeholder="Enter description"
                    />
                  </div>
                </div>

                <div className="form-group row" style={{marginBottom:"0px"}}>
                {imageShow?(
                  <img style={{ height: 135, width: 200,marginTop:"20px" }} src={imageShow} value={image}/>

                   ):
                   videoShow=='' &&  editItem?.file?.type.split('/')[0]=="image"?
                   <img
                       style={{ height: 150, width: 150 }}
                      src={ editItem.file?.url}
                  />:
                  null

                        }          
                {videoShow?(
                  <video src={videoShow} controls height={150} width={200}/>

                   ):
                   imageShow=='' &&  editItem?.file?.type.split('/')[0]=="video"?
                   <video  src={ editItem.file?.url} controls height={150} width={200}/>
                   :null
                        }          
            <label
                    htmlFor="fileImage"
                    style={{
                      width: 121,
                      margin: 20,
                      padding: 10,
                      borderRadius: 5,
                      backgroundColor: "#E6E9EC",
                      cursor: "pointer",
                    }}
                  >
                   Click To Upload
                    <img loading={"lazy"} style={{ width: 100 }} src={logo} />
                 
                  </label>
             
                

                  <input
                    style={{ display: "none" }}
                    type="file"
                    id={`fileImage`}
                    // ref={fileRef}
                    // accept="image/png, image/jpeg"
                    onChange={(e) => {
                      setimageError(false)
                      previewFunc(e.target.files[0])
                      setImage(e.target.files[0]);
                    }}
                  />

                  {/* <input type={'file'} onChange={(e) => setImage(e.target.files[0])} /> */}
                </div>
                {imageEror?
                <lable className="text-danger">Image/Video is required</lable>:
                null  
                }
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
                  disabled={loading}
                  type="submit"
                  className="btn btn-primary btn-elevate"

                >
                  Save
                </button>
              </Modal.Footer>
            </Form>
          </>
        )}
      </Formik>
    </>
  );
}
