import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  CardHeaderToolbar,
} from "../../../_metronic/_partials/controls";
import './announce.scss'
import { Modal, Spinner } from "react-bootstrap";
import { makeStyles } from '@material-ui/core/styles';
import { Collapse, Card as Muicard } from '@material-ui/core';
import CardActionArea from '@material-ui/core/CardActionArea';
import CardActions from '@material-ui/core/CardActions';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Button from '@material-ui/core/Button';
import Typography from '@material-ui/core/Typography';
import SVG from "react-inlinesvg";
import DeleteModal from "../../components/DeleteModal/DeleteModal";
import LinearProgress from "@material-ui/core/LinearProgress";
import Addannouncement from "./Addannouncement";
import { baseUrl } from "../../../services/config";
import { toAbsoluteUrl } from "../../../_metronic/_helpers";
import { Empty, Tooltip } from "antd";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';


export function Announcement() {
  const useStyles = makeStyles({

    media: {
      // height: 200,
      // width: '100%'
    },
  });
  const authtoken = localStorage.getItem("userToken");


  const [addModal, setaddModal] = useState(false);
  const [deleteModal, setdeleteModal] = useState(false);
  const [editModal, seteditModal] = useState(false);
  const [loading, setloading] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [editItem, setEditItem] = useState({});
  const [announce, setAnnounce] = useState([]);
  const [expanded, setExpanded] = React.useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };



  useEffect(() => {
    getAnnounce()
  }, [])


  const openEdit = (item) => {
    setEditItem(item);
    seteditModal(true);
    setaddModal(true);
  };

  const getAnnounce = async () => {
    setloading(true)
    await fetch(`${baseUrl}/mgmt/announcements`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setloading(false)
        console.log(data, "======")
        setAnnounce(data.payload)
      })
      .catch((err) => {
        setloading(false)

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
              disabled={announce.length<2?false:true}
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
                announce.length>0?
                announce && announce.map((item) => (
                  <div style={{ height: 430 }} className="col-md-6 mt-5">
                    <div className="annouccard">
                      <CardActionArea>
                     { item.images.length>1?

                       <div style={{ height: 250 }}>
                          <Carousel showStatus={false} showThumbs={false}>
                            {
                              item.images.map(img => (
                                <img style={{ height: 250 }} src={img.url} />
                              ))
                            }
                          </Carousel>
                        </div>
                        :
                        <div style={{ height: 250 }}>
                          {
                            item.images.map(img => (
                              <img style={{ height: 250,width:"100%" }} src={img.url} />
                            ))
                          }
                      </div>
                        }
                        <CardContent>
                          <Typography gutterBottom variant="h5" component="h2">
                            {item.title.length > 50 ? item.title.slice(0, 50) + '...' : item.title}
                          </Typography>
                          <Tooltip placement="top" title={item?.description}>
                            <Typography style={{ width: "fit-content" }}>{item?.description.length > 50 ? item?.description.slice(0, 50) + "...." : item?.description}</Typography>
                          </Tooltip>

                        </CardContent>

                      </CardActionArea>
                      <CardActions style={{ justifyContent: "center" }}>
                        <a
                          onClick={() => {
                            setSelectedId(item.id)
                            setdeleteModal(true)
                          }}
                          className="btn btn-icon btn-light btn-hover-danger btn-sm"
                        >
                          <span className="svg-icon svg-icon-md svg-icon-danger">
                            <SVG src={toAbsoluteUrl("/media/svg/icons/General/Trash.svg")} />
                          </span>
                        </a>
                        <a
                          onClick={() => openEdit(item)}
                          className="btn btn-icon btn-light btn-hover-primary btn-sm mx-3"
                        >
                          <span className="svg-icon svg-icon-md svg-icon-primary">
                            <SVG
                              src={toAbsoluteUrl("/media/svg/icons/Communication/Write.svg")}
                            />
                          </span>
                        </a>

                      </CardActions>

                    </div>
                  </div>
                ))
              :
              <div style={{display:"flex",justifyContent:"center",width:"100%"}}>
                <Empty/>
              </div>
              }
            </div>
          </CardBody>
        </>
      </Card>
      <Modal
        size="xl"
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
      <DeleteModal
        HideModal={() => setdeleteModal(false)}
        visible={deleteModal}
        // id={SelectedId}
        method="DELETE"
        reload={getAnnounce}
        url={`${baseUrl}/mgmt/announcements/${selectedId}`}
      />
    </>
  );
}
