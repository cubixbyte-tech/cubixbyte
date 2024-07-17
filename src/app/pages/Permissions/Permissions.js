import { Grid, List, ListItem, ListItemIcon, ListItemText, Paper, Typography } from '@material-ui/core'
import React from 'react'
import { useState, useEffect } from 'react'
import FolderIcon from '@material-ui/icons/Folder';
import { makeStyles } from '@material-ui/core/styles';
import { baseUrl } from '../../../services/config';
import {
  AppstoreOutlined,
  ContainerOutlined,
  DesktopOutlined,
  MailOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PieChartOutlined,
} from '@ant-design/icons';
import { Button, Menu } from 'antd';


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


const items = [
  {
    key: '1',
    icon: <PieChartOutlined />,
    label: 'User Managment',
    children: [
      {
        key: '1-1',
        label: 'Users',
      },
      {
        key: '1-2',
        label: 'Roles',
      },
      {
        key: '1-3',
        label: 'Leaver',
      },
    ],
  },
  {
    key: '2',
    icon: <DesktopOutlined />,
    label: 'Holiday',
    children: [
      {
        key: '2-1',
        label: 'Holiday Management',
      },
      {
        key: '2-2',
        label: 'Holiday Settings',
      },
    ],
  },
  {
    key: '3',
    icon: <ContainerOutlined />,
    label: 'Rota Planner',
  },
  {
    key: '4',
    icon: <ContainerOutlined />,
    label: 'DVLA Drivers',
  },
  {
    key: '5',
    icon: <ContainerOutlined />,
    label: 'Staff Announcement',
  },
  {
    key: '6',
    icon: <ContainerOutlined />,
    label: 'Staff Area',
  },

];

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
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };


  return (
    <div>
      <Paper className='p-5'>
      <div
      style={{
        width: 256,
      }}
    >
      <Button
        type="primary"
        onClick={toggleCollapsed}
        style={{
          marginBottom: 16,
        }}
      >
        {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
      </Button>
      <Menu
        onSelect={(e)=>console.log(e.key)}
        mode="inline"
        theme="dark"
        inlineCollapsed={collapsed}
        items={items}
      />
    </div>
      </Paper>
    </div>
  )
}

export default Permissions