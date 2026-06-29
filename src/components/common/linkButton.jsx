import React from 'react';
import { Button } from '@mui/material';

const LinkButton = (props) => {
  const buttonStyles = {
    textTransform: 'none',
    textDecoration: 'underline',
  };
	const {label} = props
  return (
    <Button {...props} style={buttonStyles}>
      {label}
    </Button>
  );
};

export default LinkButton;
