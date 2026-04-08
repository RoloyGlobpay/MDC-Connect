import { Container } from "@mui/material";
import { Box, Button } from '@mui/material';
import ChatBuble from './images/ChatBuble.png';



function Buttons() {
    return (
        <Container sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            padding: 2,
            gap: 2,
        }}>
            <Button
                variant="outlined"
                color="success"
                sx={{ borderRadius: 8, fontWeight: 'bold', px: 3 }}
            >
                Availability
            </Button>
            <Button
                variant="outlined"
                color="primary"
                startIcon={
                    <Box
                        component="img"
                        src={ChatBuble}
                        alt="Message"
                        sx={{ width: 24, height: 24 }}
                    />
                }
            >
                Message
            </Button>
        </Container>
    );
}

export default Buttons;