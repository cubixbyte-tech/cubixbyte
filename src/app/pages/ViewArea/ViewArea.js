import React from 'react'
import { useParams } from 'react-router-dom'
import { Card, CardBody, CardHeader, CardHeaderToolbar } from '../../../_metronic/_partials/controls'
import { Tree } from 'antd';
const { DirectoryTree } = Tree;



const ViewArea = () => {

    const params = useParams()

    const { id } = params


    const treeData = [
        {
            title: 'parent 0',
            key: '0-0',
            children: [
                {
                    title: 'leaf 0-0',
                    key: '0-0-0',
                    isLeaf: true,
                },
                {
                    title: 'leaf 0-1',
                    key: '0-0-1',
                    isLeaf: true,
                },
            ],
        },
        {
            title: 'parent 1',
            key: '0-1',
            children: [
                {
                    title: 'leaf 1-0',
                    key: '0-1-0',
                    isLeaf: true,
                },
                {
                    title: 'leaf 1-1',
                    key: '0-1-1',
                    isLeaf: true,
                },
                {
                    title: 'leaf 1-1',
                    key: '0-1-2',
                    isLeaf: true,
                },
            ],
        },
        {
            title: 'parent 3',
            key: '0-3',
            children: [
                {
                    title: 'leaf 1-3',
                    key: '0-3-0',
                    isLeaf: true,
                },
                {
                    title: 'leaf 1-1',
                    key: '0-3-1',
                    isLeaf: true,
                },
                {
                    title: 'leaf 1-1',
                    key: '0-3-2',
                    isLeaf: true,
                },
                {
                    title: 'leaf 1-1',
                    key: '0-3-3',
                    isLeaf: true,
                },
            ],
        },
    ];

    const onSelect = (keys, info) => {
        console.log('Trigger Select', keys, info);
    };
    const onExpand = (keys, info) => {
        console.log('Trigger Expand', keys, info);
    };


    return (
        <>
            <Card>
                <CardHeader title="ABC Area">
                    <CardHeaderToolbar>
                        <button
                            type="button"
                            className="btn btn-primary"
                        // onClick={() => {
                        // }}
                        >
                            Upload File
                        </button>
                    </CardHeaderToolbar>
                </CardHeader>
                <CardBody>


                    <div className='row'>


                        <div style={{
                            borderRight: '1px solid black'
                        }} className='col-md-2'>

                            <DirectoryTree
                                multiple
                                defaultExpandAll
                                onSelect={onSelect}
                                onExpand={onExpand}
                                treeData={treeData}
                            />

                        </div>


                        <div className='col-md-10'>
                            <h1>details</h1>
                        </div>


                    </div>


                </CardBody>
            </Card>
        </>
    )
}

export default ViewArea