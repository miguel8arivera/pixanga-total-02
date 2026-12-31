import type { ReactNode } from 'react'
import { Box, Button, CircularProgress, Typography } from '@mui/material'
import type { Resource } from '../useResource'

interface ResourceViewProps<T> {
  resource: Resource<T[]>
  loadingText: string
  errorText: string
  emptyText: string
  children: (items: T[]) => ReactNode
}

/** Shows the loading, error and empty states of a list, and the list itself once it has items. */
export default function ResourceView<T>({ resource, loadingText, errorText, emptyText, children }: ResourceViewProps<T>) {
  if (resource.status === 'ready' && resource.data.length > 0) return children(resource.data)

  return (
    <Box
      role={resource.status === 'error' ? 'alert' : 'status'}
      sx={{
        minHeight: 220,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        textAlign: 'center',
        border: '2px dashed currentColor',
        borderRadius: 4,
        p: 4,
      }}
    >
      {resource.status === 'loading' && <CircularProgress color="inherit" aria-hidden="true" />}
      <Typography sx={{ fontSize: '1.15rem', fontWeight: 600, maxWidth: 520 }}>
        {resource.status === 'loading' ? loadingText : resource.status === 'error' ? errorText : emptyText}
      </Typography>
      {resource.status === 'error' && (
        <Button onClick={resource.retry} variant="contained" color="secondary">
          Reintentar
        </Button>
      )}
    </Box>
  )
}
