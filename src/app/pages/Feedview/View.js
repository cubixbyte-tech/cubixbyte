import React from 'react'
import { Card, CardBody, CardHeader, CardHeaderToolbar } from '../../../_metronic/_partials/controls'
import FeedCard from './FeedCard'

function View() {
  return (
    <Card>
                <CardHeader title="Feeds View">
                    <CardHeaderToolbar>

                 

                    </CardHeaderToolbar>
                </CardHeader>
                <CardBody>

                     <FeedCard/>        
                </CardBody>
            </Card>
  )
}

export default View
