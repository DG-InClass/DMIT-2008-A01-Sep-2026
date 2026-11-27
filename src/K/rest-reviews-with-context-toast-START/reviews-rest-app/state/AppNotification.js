// state/AppNotification.js
import { useState, createContext } from 'react';

import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

export const AppNotificationContext = createContext({});

export default function AppNotification(props) {
    const [isOpen, setIsOpen] = useState(false);
    const [text, setText] = useState('');
    const [severity, setSeverity] = useState('success');

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setIsOpen(false);
    }

    const showNotification = ({message, severity}) => {
        setText(message);
        setSeverity(severity);
        setIsOpen(true); // display the message
    }

    return <AppNotificationContext.Provider value={ {showNotification} }>
        {props.children}
        <Snackbar autoHideDuration={6000} open={isOpen} onclose={handleClose}>
            <MuiAlert elevation={6} severity={severity}
                variant="filled" sx={{ width: '100%' }}
            >
                {text}
            </MuiAlert>
        </Snackbar>
    </AppNotificationContext.Provider>
}
