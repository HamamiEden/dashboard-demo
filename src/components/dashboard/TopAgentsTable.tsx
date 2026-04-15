import React from 'react';
import { Table } from '../shared/Table';
import Typography from '@mui/material/Typography';
import { mockTopAgents, type AgentUsage } from '../../api/mockData';
import type { Column } from '../shared/Table';

const columns: Column<AgentUsage>[] = [
  {
    key: 'name',
    header: 'Agent',
    render: (val) => (
      <Typography variant="body2" sx={{ fontWeight: 500 }}>
        {String(val)}
      </Typography>
    ),
  },
  {
    key: 'requests',
    header: 'Usage (requests)',
    align: 'right',
    render: (val) => (
      <Typography variant="body2" color="text.secondary">
        {(val as number).toLocaleString()}
      </Typography>
    ),
  },
];

export interface TopAgentsTableProps {
  agents?: AgentUsage[];
}

export const TopAgentsTable: React.FC<TopAgentsTableProps> = ({ agents = mockTopAgents }) => {
  return <Table columns={columns} rows={agents} emptyMessage="No agents found" />;
};

export default TopAgentsTable;
