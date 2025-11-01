import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchWagonAudit, fetchItemAudit } from '../api/api';
import { AuditEntry } from '../types';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import Box from '@mui/material/Box';

interface Props {
  entityType: 'wagon' | 'item';
  entityUuid: string;
}

export default function AuditTable({ entityType, entityUuid }: Props) {
  const { data, isLoading } =
    entityType === 'wagon'
      ? useQuery(['audit', 'wagon', entityUuid], () => fetchWagonAudit(entityUuid, 0, 50))
      : useQuery(['audit', 'item', entityUuid], () => fetchItemAudit(entityUuid, 0, 50));

  const rows = data?.content?.map((e) => ({ id: e.id, ...e })) ?? [];

  const columns: GridColDef[] = [
    { field: 'changedAt', headerName: 'When', width: 200 },
    { field: 'action', headerName: 'Action', width: 120 },
    { field: 'changedBy', headerName: 'By', width: 140 },
    { field: 'changes', headerName: 'Changes', width: 400, renderCell: (params) => JSON.stringify(params.value) }
  ];

  return (
    <Box sx={{ height: 350 }}>
      <DataGrid rows={rows} columns={columns} pageSize={50} rowsPerPageOptions={[50]} loading={isLoading} />
    </Box>
  );
}