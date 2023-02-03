import React from 'react';
import { EditOutlined, DeleteOutlined, SettingOutlined } from '@ant-design/icons';
import { Avatar, Card, Skeleton } from 'antd';
const { Meta } = Card;
const GroupCard = ({
    loading,
    item,
    onEditClick,
    onDeleteClick
}) => (
    <Card
        hoverable
        // onClick={()=> alert('showwW?')}
        style={{
            width: 250,
            margin: 10
        }}
        cover={
            <img
                alt="example"
                src="https://app.connecteam.com/images/categories/shift-scheduler/calendar-icon@2x.svg"
            />
        }
        actions={[
            <SettingOutlined onClick={() => alert('aah')} key="setting" />,
            <EditOutlined onClick={() => onEditClick(item)} key="edit" />,
            <DeleteOutlined onClick={() => onDeleteClick(item)} key="ellipsis" />,
        ]}
        loading={loading}
    >
        <Skeleton loading={loading} avatar active>
            <Meta
                // avatar={<Avatar src="https://joeschmoe.io/api/v1/random" />}
                title={item.name}
                description="Job Scheduling"
            />
        </Skeleton>

    </Card>
);
export default GroupCard;