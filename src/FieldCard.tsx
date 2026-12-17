import {
  Card,
  CardContent,
  CardMedia,
  Chip,
  Rating,
  Stack,
  Typography,
} from '@mui/material'
import type { FootballField } from './types'

interface FieldCardProps {
  field: FootballField
}

export default function FieldCard({ field }: FieldCardProps) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="180"
        image={field.image}
        alt={field.title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h2" gutterBottom>
          {field.title}
        </Typography>
        <Rating value={field.rating} precision={0.5} readOnly sx={{ mb: 1 }} />
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {field.description}
        </Typography>
        <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
          Recommendations
        </Typography>
        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
          {field.recommendations.map((tip) => (
            <Chip key={tip} label={tip} size="small" />
          ))}
        </Stack>
      </CardContent>
    </Card>
  )
}
