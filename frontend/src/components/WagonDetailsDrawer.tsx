import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchWagonInventory } from '../api/api';
import { WagonInventoryResponse } from '../types';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import CircularProgress from '@mui/material/CircularProgress';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Paper from '@mui/material/Paper';
import AuditTable from './AuditTable';

interface Props {
  wagonUuid: string;
  onClose: () => void;
}

export default function WagonDetailsDrawer({ wagonUuid, onClose }: Props) {
  const { data, isLoading, error } = useQuery(['wagonInventory', wagonUuid], () => fetchWagonInventory(wagonUuid), {
    enabled: !!wagonUuid
  });

  return (
    <Box sx={{ width: 680, padding: 2 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h6">Wagon details</Typography>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>
      <Divider sx={{ my: 1 }} />
      {isLoading && <CircularProgress />}
      {error && <Typography color="error">Failed to load inventory</Typography>}
      {data && (
        <>
          <Paper sx={{ p: 2, mb: 2 }}>
            <Typography variant="subtitle1">Wagon</Typography>
            <Typography>UUID: {data.wagon.uuid}</Typography>
            <Typography>Number: {data.wagon.number}</Typography>
            <Typography>Type: {data.wagon.type}</Typography>
          </Paper>

          <Typography variant="subtitle1">Groups & Items</Typography>
          {data.groups.map((gwi) => (
            <Paper key={gwi.group.uuid} sx={{ p: 1, mb: 1 }}>
              <Typography variant="subtitle2">{gwi.group.name ?? 'Group'}</Typography>
              <List dense>
                {gwi.items.map((it) => (
                  <ListItem key={it.uuid}>
                    {it.name} — {it.quantity ?? '-'}
                  </ListItem>
                ))}
              </List>
            </Paper>
          ))}

          <Divider sx={{ my: 2 }} />
          <Typography variant="subtitle1">Audit</Typography>
          <AuditTable entityType="wagon" entityUuid={wagonUuid} />
        </>
      )}
    </Box>
  );
}