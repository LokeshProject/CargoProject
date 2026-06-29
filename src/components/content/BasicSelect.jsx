import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { fabClasses } from '@mui/material';

export default function BasicSelect({id, label, value, options, action, disabled, width}) {
  const handleChange = (event) => {
    action(event.target.value);
  };

  // console.log(options)

  return (
      <FormControl fullWidth={true} sx={{ m: 1,  width , }}>
        <InputLabel sx={{ fontSize:13, marginTop:'3px', background: 'white', padding: '0px 10px 0px 2px' }} id="demo-simple-select-label">{label}</InputLabel>
        <Select
          labelId={`demo-simple-select-label_${id}`}
          id={`demo-simple-select_${id}`}
          value={value}
          label={label}
          onChange={handleChange}
          disabled={disabled}
        >
          {
            options.map((category, index) => {
                return <MenuItem key={`bs_menuitem_${index}`} value={category}>{category}</MenuItem>
            })
           }
        </Select>
      </FormControl>
  );
}
