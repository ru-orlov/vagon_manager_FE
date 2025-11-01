import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchWagons } from '../api/api';
import { Wagon } from '../types';
import { DataGrid, GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import CircularProgress from '@mui/material/CircularProgress';
import Paper from '@mui/material/Paper';
import Drawer from '@mui/material/Drawer';
import WagonDetailsDrawer from './WagonDetailsDrawer';
import debounce from 'lodash.debounce';

export default function WagonsTable() {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [search, setSearch] = useState('');
  const [selectedWagon, setSelectedWagon] = useState<string | null>(null);

  const qs = useMemo(() => ({ page, size: pageSize, search }), [page, pageSize, search]);

  const { data, isLoading } = useQuery(
    ['wagons', qs],
    () => fetchWagons(page, pageSize, search, 'updatedAt,desc'),
    { keepPreviousData: true }
  );

  const handleOpen = (uuid: string) => setSelectedWagon(uuid);
  const handleClose = () => setSelectedWagon(null);

  const columns: GridColDef[] = [
    { field: 'number', headerName: 'Number', width: 140 },
    { field: 'type', headerName: 'Type', width: 120 },
    { field: 'updatedAt', headerName: 'Updated At', width: 220 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      renderCell: (params: GridRenderCellParams<any>) => {
        const row = params.row as Wagon;
        return (
          <IconButton size="small" onClick={() => handleOpen(row.uuid)}>
            <OpenInNewIcon />
          </IconButton>
        );
      }
    }
  ];

  const rows = data?.content?.map((w) => ({ id: w.uuid, ...w })) ?? [];

  // debounce search input
  const onSearchChange = useMemo(
    () =>
      debounce((value: string) => {
        setPage(0);
        setSearch(value);
      }, 300),
    []
  );

  return (
    <Paper elevation={2} style={{ padding: 12 }}>
      <Box display="flex" gap={2} alignItems="center" mb={2}>
        <TextField
          label="Search (number / type)"
          variant="outlined"
          size="small"
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {isLoading && <CircularProgress size={20} />}
      </Box>

      <div style={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={rows}
          columns={columns}
          pagination
          page={page}
          pageSize={pageSize}
          rowCount={data?.totalElements ?? 0}
          paginationMode="server"
          onPageChange={(newPage) => setPage(newPage)}
          onPageSizeChange={(newSize) => {
            setPageSize(newSize);
            setPage(0);
          }}
          rowsPerPageOptions={[10, 20, 50]}
          loading={isLoading}
        />
      </div>

      <Drawer anchor="right" open={!!selectedWagon} onClose={handleClose}>
        {selectedWagon && <WagonDetailsDrawer wagonUuid={selectedWagon} onClose={handleClose} />}
      </Drawer>
    </Paper>
  );
}