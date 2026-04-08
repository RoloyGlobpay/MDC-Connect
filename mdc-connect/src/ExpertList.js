import experts from './experts';
import { Card, CardContent, Typography, Chip, Stack } from '@mui/material';
import Buttons from './Buttons';

function ExpertList() {
  return (
    <div>
      {experts.map(expert => (
        <Card key={expert.id} style={{ marginBottom: 16 }}>
          <CardContent>
            <Typography variant="h6">{expert.name}</Typography>
            <Typography color="textSecondary">{expert.position} - {expert.department}</Typography>
            <Typography variant="body2" style={{ marginTop: 8 }}>
              <strong>Skills:</strong>
            </Typography>
            <Stack direction="row" spacing={1} style={{ marginBottom: 8 }}>
              {expert.skills.map(skill => (
                <Chip key={skill} label={skill} />
              ))}
            </Stack>
            <Typography variant="body2">
              <strong>Languages:</strong> {expert.languages.join(', ')}
            </Typography>
            <Typography variant="body2" style={{ marginTop: 8 }}>
              <strong>Experience:</strong> {expert.experience}
            </Typography>
            <Typography variant="body2" style={{ marginTop: 8 }}>
              <strong>Contact:</strong> {expert.contact}
            </Typography>
          </CardContent>
          <Buttons />
        </Card>
      ))}
    </div>
  );
}

export default ExpertList;