import React from 'react'

import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import dayjs from 'dayjs';
const TimePickerOA = (props) => {
    const {
        id,
        label,
        valueFormat = 'HH:mm:ss',
        value = '',
        onChange, onKeyDown
    } = props
    return (
        <div className='time-container'>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <TimePicker
                    label={label}
                    id={id}
                    value={dayjs(value, valueFormat)}
                    onChange={(val) => {
                        onChange(dayjs(val).format(valueFormat))
                    }}
                    onKeyDown={onKeyDown}
                    minutesStep={1}
                    ampm={false}
                    sx={{
                        'svg': { color: '#777 !important' },
                        '.MuiInputBase-input': {
                            padding: '10px 10px !important'
                        },
                        'input': {
                            color: "#444 !important",
                            fontSize: "14px !important",
                            fontWeight: "500 !important",
                        },
                        '.MuiFormLabel-root': {
                            color: '#666 !important',
                            fontSize: "14px !important",
                            backgroundColor: '#fff',
                            fontWeight: '500'
                        },
                        '.MuiOutlinedInput-notchedOutline': {
                            border: '2px solid #ddd !important'
                        }
                    }}
                />
            </LocalizationProvider>
        </div>
    )
}

export default TimePickerOA