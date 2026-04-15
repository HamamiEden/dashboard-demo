import React from 'react';
import MuiTable from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { colorTokens, typographyTokens } from '../../design-system/theme/tokens';

export interface Column<T> {
  key: keyof T | string;
  header: string;
  width?: number | string;
  align?: 'left' | 'center' | 'right';
  render?: (value: unknown, row: T) => React.ReactNode;
}

export interface TableProps<T extends { id: string }> {
  columns: Column<T>[];
  rows: T[];
  emptyMessage?: string;
  stickyHeader?: boolean;
  maxHeight?: number | string;
}

export function Table<T extends { id: string }>({
  columns,
  rows,
  emptyMessage = 'No data found',
  stickyHeader = false,
  maxHeight,
}: TableProps<T>) {
  return (
    <TableContainer sx={{ maxHeight }}>
      <MuiTable stickyHeader={stickyHeader} size="small">
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableCell
                key={String(col.key)}
                align={col.align ?? 'left'}
                width={col.width}
                sx={{
                  fontSize: typographyTokens.fontSize.sm,
                  fontWeight: typographyTokens.fontWeight.semibold,
                  color: colorTokens.neutral[500],
                  backgroundColor: 'inherit',
                  borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
                  py: 1,
                }}
              >
                {col.header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} align="center" sx={{ py: 4 }}>
                <Typography variant="body2" color="text.secondary">
                  {emptyMessage}
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow
                key={row.id}
                hover
                sx={{ '&:last-child td': { borderBottom: 0 } }}
              >
                {columns.map((col) => {
                  const rawValue = (row as Record<string, unknown>)[col.key as string];
                  return (
                    <TableCell
                      key={String(col.key)}
                      align={col.align ?? 'left'}
                      sx={{
                        fontSize: typographyTokens.fontSize.md,
                        py: 1.25,
                        borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
                      }}
                    >
                      {col.render ? (
                        <Box>{col.render(rawValue, row)}</Box>
                      ) : (
                        String(rawValue ?? '')
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))
          )}
        </TableBody>
      </MuiTable>
    </TableContainer>
  );
}

export default Table;
