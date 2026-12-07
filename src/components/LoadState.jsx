import { Alert, Box, Button, Skeleton, Stack } from '@mui/material';

export default function LoadState({ error, retry, label = 'Загрузка каталога' }) {
  if (error) {
    return (
      <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
        <Alert severity="error">Не удалось загрузить данные. {error}</Alert>
        <Button variant="outlined" onClick={retry}>Попробовать снова</Button>
      </Stack>
    );
  }

  return (
    <Box role="status" aria-label={label} aria-busy="true">
      <Skeleton variant="rounded" width="48%" height={42} animation="wave" />
      <Skeleton variant="rounded" height={180} animation="wave" sx={{ mt: 2 }} />
    </Box>
  );
}
