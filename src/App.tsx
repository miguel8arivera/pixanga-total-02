import { Container, Grid, Typography } from '@mui/material'
import FieldCard from './FieldCard'
import { fields } from './data'

export default function App() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Football Fields
      </Typography>
      <Grid container spacing={3}>
        {fields.map((field) => (
          <Grid key={field.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <FieldCard field={field} />
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}
