import React from 'react';
import { Tag } from 'antd';

const STATUS_COLORS: Record<string, string> = {
  // General
  active: 'green',
  inactive: 'default',
  // Workflow
  open: 'blue',
  pending: 'orange',
  in_progress: 'processing',
  completed: 'green',
  closed: 'default',
  cancelled: 'default',
  failed: 'red',
  // Cases
  pending_external: 'orange',
  escalated: 'red',
  resolved: 'cyan',
  // PA
  draft: 'default',
  submitted: 'blue',
  pending_review: 'orange',
  approved: 'green',
  denied: 'red',
  partially_approved: 'gold',
  expired: 'default',
  // Appeals
  upheld: 'red',
  overturned: 'green',
  partially_overturned: 'gold',
  withdrawn: 'default',
  // Outreach
  queued: 'orange',
  sending: 'processing',
  sent: 'green',
  delivered: 'green',
  bounced: 'red',
  opted_out: 'default',
  // Tasks
  scheduled: 'purple',
  // Consent
  captured: 'green',
  revoked: 'red',
};

interface StatusTagProps {
  status: string;
  size?: 'default' | 'small';
}

const StatusTag: React.FC<StatusTagProps> = ({ status, size }) => {
  const color = STATUS_COLORS[status] || 'default';
  const label = status.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return <Tag color={color} style={size === 'small' ? { fontSize: 11 } : undefined}>{label}</Tag>;
};

export default StatusTag;
