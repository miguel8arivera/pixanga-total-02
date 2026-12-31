import type { ReactNode } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'
import { Box, Checkbox, FormControlLabel, FormHelperText } from '@mui/material'
import { pitch } from '../theme'

// Shared look of the forms: light inputs over a green card.
export const display = '"Big Shoulders Display Variable", sans-serif'

export const fieldLabel = {
  fontFamily: display,
  fontWeight: 700,
  fontSize: '1.15rem',
  textTransform: 'uppercase',
  display: 'block',
  mb: 0.5,
} as const

export const inputSx = {
  '& .MuiOutlinedInput-root': { bgcolor: pitch.chalk, borderRadius: 1 },
  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
}

export const helperText = { color: pitch.chalk, '&.Mui-error': { color: pitch.yellowCard }, fontWeight: 600, mx: 0 }

export const submitSx = {
  py: 1.3,
  fontFamily: display,
  fontSize: '1.5rem',
  textTransform: 'uppercase',
  borderRadius: 8,
} as const

export const phoneInput = {
  type: 'tel',
  autoComplete: 'tel-national',
  placeholder: '999 999 999',
  slotProps: { htmlInput: { inputMode: 'numeric', maxLength: 9 }, formHelperText: { sx: helperText } },
}

/** Takes the whole row of a two-column form. */
export function FullRow({ children }: { children: ReactNode }) {
  return <Box sx={{ gridColumn: { sm: '1 / -1' } }}>{children}</Box>
}

interface ConsentCheckboxProps {
  id: string
  label: string
  /** Current form value. MUI does not notice a form reset if the checkbox is uncontrolled. */
  checked: boolean
  error: string | undefined
  registration: UseFormRegisterReturn
}

export function ConsentCheckbox({ id, label, checked, error, registration }: ConsentCheckboxProps) {
  return (
    <>
      <FormControlLabel
        control={
          <Checkbox
            {...registration}
            checked={checked}
            slotProps={{
              input: { 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-error` : undefined },
            }}
            sx={{ color: pitch.chalk, '&.Mui-checked': { color: pitch.yellowCard } }}
          />
        }
        label={label}
        sx={{ alignItems: 'flex-start', mr: 0, '& .MuiFormControlLabel-label': { pt: 1, fontWeight: 600 } }}
      />
      {error && (
        <FormHelperText id={`${id}-error`} error sx={helperText}>
          {error}
        </FormHelperText>
      )}
    </>
  )
}
