import { TextField } from '@mui/material';

export default function FormField({ name, error, multiline = false, ...props }) {
  return (
    <TextField
      id={`order-${name}`}
      name={name}
      error={Boolean(error)}
      helperText={error}
      fullWidth
      multiline={multiline}
      minRows={multiline ? 3 : undefined}
      {...props}
    />
  );
}
