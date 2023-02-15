import React, { useState } from 'react'
import RotaCalendarMobi from '../../components/RotaCalendarMobi/RotaCalendarMobi'
import CalendarTwo from '../../components/CalendarTwo/CalendarTwo';

import { useParams } from 'react-router-dom';


const RotaCalendar = () => {
    const params = useParams()
    const { id } = params

    return (
        <div>
            <RotaCalendarMobi rotaId={id} />

        </div>
    )
}

export default RotaCalendar