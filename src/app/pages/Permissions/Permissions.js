import { Grid, List, ListItem, ListItemIcon, ListItemText, Paper, Typography } from '@material-ui/core'
import React from 'react'
import { useState, useEffect } from 'react'
import FolderIcon from '@material-ui/icons/Folder';
import { makeStyles } from '@material-ui/core/styles';
import { baseUrl } from '../../../services/config';



const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    maxWidth: 752,
  },
  demo: {
    backgroundColor: theme.palette.background.paper,
  },
  title: {
    margin: theme.spacing(4, 0, 2),
  },
}));




const Permissions = () => {

  const classes = useStyles();

  const [loading, setloading] = useState(false)
  const [list, setList] = useState([])

  const authtoken = localStorage.getItem("userToken");

  useEffect(() => {
    getPermissions()
  }, [])

  const getPermissions = () => {
    setloading(true)
    fetch(`${baseUrl}/asset/permissions`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${authtoken}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setloading(false)
        console.log("List", data.payload);
        setList(data.payload)
      })
      .catch((err) => {
        setloading(false)
        console.log(err);
      });
  };



  return (
    <div>
      <Paper className='p-5'>
        <Grid item xs={12} md={6}>
          <Typography variant="h6" className={classes.title}>
            List of Permissions
          </Typography>
          <div className={classes.demo}>
            <List>

              {
                list.map(per => (
                  <ListItem>
                    <ListItemIcon>
                      <FolderIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary={per.name}
                    // secondary={'Secondary text'}
                    />
                  </ListItem>
                ))
              }



            </List>
          </div>
        </Grid>
      </Paper>
    </div>
  )
}

export default Permissions