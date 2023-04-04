import { Avatar, Card as Carder, CardContent, Typography } from '@material-ui/core';
import { makeStyles } from '@material-ui/styles';
import React, { useEffect, useState } from 'react'
import { Card, CardBody, CardHeader, CardHeaderToolbar } from '../../../_metronic/_partials/controls'
import './Clock.css'
import { ClockCircleOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom';
import { baseUrl } from '../../../services/config';
import { Spinner } from 'react-bootstrap';
const ClockInOut = () => {



  const authtoken = localStorage.getItem("userToken");

  const [isLoading, setisLoading] = useState(false)





  const useStyles = makeStyles({
    root: {
      minWidth: 275,
    },
    bullet: {
      display: 'inline-block',
      margin: '0 2px',
      transform: 'scale(0.8)',
    },
    title: {
      fontSize: 14,
    },
    pos: {
      marginBottom: 12,
    },
  });
  const classes = useStyles();
  const getColor = () => {
    let color = ''

    color = Math.floor(Math.random() * 16777215).toString(16)
    return color
  }


  const [usersList, setUsersList] = useState([])


  useEffect(() => {
    getUsers()
  }, [])



  const getUsers = () => {
    setisLoading(true)
    fetch(`${baseUrl}/mgmt/users`, {
      headers: {
        Authorization: `Bearer ${authtoken}`

      }
    }).then(res => res.json())
      .then((data) => {
        setUsersList(data.payload)
        setisLoading(false)

      }).catch(err => {
        console.log(err)
        setisLoading(false)

      })
  }



  return (
    <>
      <Card>

        <CardHeader title="Clock in/out">
          <CardHeaderToolbar>

          </CardHeaderToolbar>
        </CardHeader>
        <CardBody>
          {isLoading && <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}

          >
            <Spinner animation='border' />
          </div>}

          <div className='row'>



            {
              usersList && usersList.map((user) => (
                <div key={user.id} className='col-md-4 mt-3'>
                  <Link to={`/In-Out-details/${user.id}/${user.username}`}>
                    <Carder className="usersCard" variant="outlined">
                      <CardContent className='text-center'>
                        <div style={{ display: "flex", justifyContent: "center" }}>
                          <Avatar style={{ backgroundColor: `#${getColor()}`, height: "60px", width: "66px" }} alt={"A"} src="#" />
                        </div>

                        <h5 style={{ paddingTop: "10px" }}>
                          {user.username}
                        </h5>
                        <div className='d-flex justify-content-center'>
                          <ClockCircleOutlined style={{ marginTop: "3px", marginRight: "3px" }} />
                          <Typography className={classes.title} color="textSecondary" gutterBottom>
                            Clock In/Out
                          </Typography>
                        </div>
                      </CardContent>

                    </Carder>
                  </Link>
                </div>
              ))

            }
            {/* <div className='col-md-4'>
              <Carder className="usersCard" variant="outlined">
                <CardContent className='text-center'>
                  <div style={{ display: "flex", justifyContent: "center" }}>
                    <Avatar style={{ backgroundColor: `#${getColor()}`, height: "60px", width: "66px" }} alt={"G"} src="#" />
                  </div>

                  <h5 style={{ paddingTop: "10px" }}>
                    Gimmi Nishim
                  </h5>
                  <div className='d-flex justify-content-center'>
                    <ClockCircleOutlined style={{ marginTop: "3px", marginRight: "3px" }} />
                    <Typography className={classes.title} color="textSecondary" gutterBottom>
                      Clock In/Out
                    </Typography>
                  </div>
                </CardContent>

              </Carder>
            </div>
            <div className='col-md-4'>
              <Carder className="usersCard" variant="outlined">
                <CardContent className='text-center'>
                  <div style={{ display: "flex", justifyContent: "center" }}>
                    <Avatar style={{ backgroundColor: `#${getColor()}`, height: "60px", width: "66px" }} alt={"F"} src="#" />
                  </div>

                  <h5 style={{ paddingTop: "10px" }}>
                    Fablous Forgoson
                  </h5>
                  <div className='d-flex justify-content-center jbss'>
                    <ClockCircleOutlined style={{ marginTop: "3px", marginRight: "3px" }} />
                    <Typography className={classes.title} color="textSecondary" gutterBottom>
                      Clock In/Out
                    </Typography>
                  </div>
                </CardContent>

              </Carder>
            </div> */}
          </div>
        </CardBody>
      </Card>
    </>
  )
}

export default ClockInOut