import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  CardHeaderToolbar,
} from "../../../_metronic/_partials/controls";
// import './announce.scss'
import { Modal, Spinner } from "react-bootstrap";
import { makeStyles } from '@material-ui/core/styles';
import {Card as Muicard}  from '@material-ui/core';
import CardActionArea from '@material-ui/core/CardActionArea';
import CardActions from '@material-ui/core/CardActions';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Button from '@material-ui/core/Button';
import Typography from '@material-ui/core/Typography';
import SVG from "react-inlinesvg";



import LinearProgress from "@material-ui/core/LinearProgress";
import Addannouncement from "./Addannouncement";
import { baseUrl } from "../../../services/config";
import { toAbsoluteUrl } from "../../../_metronic/_helpers";

export function Announcement() {
  const useStyles = makeStyles({
    root: {
      maxWidth: 345,
      height: 330,
    },
    media: {
      height: 200,
    },
  });
  const authtoken = localStorage.getItem("userToken");


  const [addModal, setaddModal] = useState(false);

  const [editModal, seteditModal] = useState(false);
  const [loading, setloading] = useState(false);


  const [selectedId, setSelectedId] = useState("");
  const [editItem, setEditItem] = useState({});
  const [announce, setAnnounce] = useState([]);

useEffect(() => {
  getAnnounce()
}, [])


  const openEdit = (item) => {
    setEditItem(item);
    seteditModal(true);
    setaddModal(true);
  };

  const getAnnounce = async () => {
    await fetch(`${baseUrl}/mgmt/announcements`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data,"======")
        setAnnounce(data.payload)
      })
      .catch((err) => {
        console.log("", err);
      });
  };


  const classes = useStyles();
  return (
    <>
      {loading ? <LinearProgress /> : null}
      <Card>
        <>
          <CardHeader title="Announcements">
            <CardHeaderToolbar>
              <button
                type="button"
                className="btn btn-primary mx-2"
                onClick={() => {
                  seteditModal(false);
                  setaddModal(true);
                }}
              >
                New Announcement
              </button>
            </CardHeaderToolbar>
          </CardHeader>
          <CardBody>
              <div className="row">
           {
            announce && announce.map((item)=>(
              <div className="col-md-4">
   <Muicard className={classes.root}>
      <CardActionArea>
        <CardMedia
          className={classes.media}
          image={item?.image?.url}
          title="Contemplative Reptile"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="h2">
          { item.title}

          </Typography>
          <Typography variant="body2" color="textSecondary" component="p">
         { item.description}
          </Typography>
        </CardContent>

      </CardActionArea>
      <CardActions style={{justifyContent:"center"}}>
      <a
        className="btn btn-icon btn-light btn-hover-danger btn-sm"
      >
        <span className="svg-icon svg-icon-md svg-icon-danger">
          <SVG src={toAbsoluteUrl("/media/svg/icons/General/Trash.svg")} />
        </span>
      </a>
      <a
        className="btn btn-icon btn-light btn-hover-primary btn-sm mx-3"
      >
        <span className="svg-icon svg-icon-md svg-icon-primary">
          <SVG
            src={toAbsoluteUrl("/media/svg/icons/Communication/Write.svg")}
          />
        </span>
      </a>
        
      </CardActions>

    </Muicard>
             </div> 
            ))
           } 
                </div>  
          </CardBody>
        </>
      </Card>
      <Modal
        animation={true}
        show={addModal}>
        <Modal.Header>
          <h4>{editModal ? "Edit Announcements" : "Add New Announcements"}</h4>
        </Modal.Header>
        <Addannouncement
      editItem={editModal ? editItem : ""}
      reload={getAnnounce}
      isEdit={editModal ? true : false}
      onHide={() => setaddModal(false)}
        />
      </Modal>

    </>
  );
}
