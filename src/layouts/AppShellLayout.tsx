/**
 * AppShellLayout — ProLayout-based shell with 3-section sidebar navigation
 * for the Hub AI layer: Global (Registry/Rules), Domain Apps (11 apps),
 * Operations (Queues/Monitoring/Lineage/Analytics/Models/Prompts/Audit).
 */
import React, { useMemo } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { ProLayout } from '@ant-design/pro-components';
import { Select, Button, Space, Tag, Dropdown, Avatar } from 'antd';
import type { MenuProps } from 'antd';
import {
  DashboardOutlined,
  AppstoreOutlined,
  PartitionOutlined,
  ExperimentOutlined,
  ThunderboltOutlined,
  MedicineBoxOutlined,
  UserOutlined,
  LineChartOutlined,
  EnvironmentOutlined,
  SafetyOutlined,
  DollarOutlined,
  HeartOutlined,
  FundOutlined,
  MessageOutlined,
  SendOutlined,
  InboxOutlined,
  MonitorOutlined,
  AuditOutlined,
  BarChartOutlined,
  FileTextOutlined,
  LockOutlined,
  LogoutOutlined,
  SunOutlined,
  MoonOutlined,
} from '@ant-design/icons';
import { useProgrammeFilter } from '@/contexts/ProgrammeContext';
import { useAuth } from '@/auth/AuthProvider';
import { useAvatar } from '@/hooks/useAvatar';
import { useTheme } from '@/contexts/ThemeContext';

const HIDDEN_ROLES = new Set(['default-roles-hubcrm', 'offline_access', 'uma_authorization']);

const AppShellLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { selectedProgrammeId, setSelectedProgrammeId, programmes } = useProgrammeFilter();
  const { avatarUrl } = useAvatar();
  const { isDark, toggleTheme } = useTheme();

  const programmeOptions = [
    { label: 'All Programmes', value: '' },
    ...programmes.map((p) => ({ label: p.name, value: p.id })),
  ];

  const displayName = useMemo(() => {
    if (user?.name) return user.name;
    if (user?.preferredUsername) return user.preferredUsername;
    if (user?.email) return user.email;
    return 'User';
  }, [user]);

  const initials = useMemo(() => {
    const name = user?.name || user?.preferredUsername || '';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase() || 'U';
  }, [user]);

  const primaryRole = useMemo(() => {
    const meaningful = user?.roles.filter((r) => !HIDDEN_ROLES.has(r)) ?? [];
    if (meaningful.includes('super_admin')) return 'Super Admin';
    if (meaningful.includes('admin')) return 'Admin';
    if (meaningful.length > 0) {
      return meaningful[0].replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    }
    return 'User';
  }, [user]);

  const roleTagColor =
    primaryRole === 'Super Admin' ? 'gold' : primaryRole === 'Admin' ? 'blue' : 'geekblue';

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      label: 'Profile',
      disabled: true,
    },
    { type: 'divider' },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      danger: true,
      onClick: logout,
    },
  ];

  return (
    <ProLayout
      title="Hub AI"
      logo={<ThunderboltOutlined style={{ fontSize: 22, color: '#1677ff' }} />}
      layout="side"
      navTheme={isDark ? 'realDark' : 'light'}
      fixSiderbar
      fixedHeader
      siderWidth={240}
      location={{ pathname: location.pathname }}
      route={{
        path: '/',
        routes: [
          // ── Section 1: Global ──────────────────────────────────────────
          { path: '/', name: 'Dashboard', icon: <DashboardOutlined /> },
          { path: '/services', name: 'Services', icon: <AppstoreOutlined /> },
          {
            path: '/rules',
            name: 'Rule Engine',
            icon: <PartitionOutlined />,
            routes: [
              { path: '/rules', name: 'Rule Sets', icon: <AppstoreOutlined /> },
              { path: '/rules/test', name: 'Testing Sandbox', icon: <ExperimentOutlined /> },
            ],
          },
          // ── Section 2: Domain Apps ─────────────────────────────────────
          {
            path: '/apps/core',
            name: 'Core',
            icon: <ThunderboltOutlined />,
            routes: [
              { path: '/apps/core', name: 'Overview', icon: <DashboardOutlined /> },
              { path: '/apps/core/catalog', name: 'AI Catalog', icon: <AppstoreOutlined /> },
            ],
          },
          {
            path: '/apps/hcp-connect',
            name: 'HCP Connect',
            icon: <MedicineBoxOutlined />,
            routes: [
              { path: '/apps/hcp-connect', name: 'Overview', icon: <DashboardOutlined /> },
              { path: '/apps/hcp-connect/catalog', name: 'AI Catalog', icon: <AppstoreOutlined /> },
            ],
          },
          {
            path: '/apps/patient-connect',
            name: 'Patient Connect',
            icon: <UserOutlined />,
            routes: [
              { path: '/apps/patient-connect', name: 'Overview', icon: <DashboardOutlined /> },
              {
                path: '/apps/patient-connect/catalog',
                name: 'AI Catalog',
                icon: <AppstoreOutlined />,
              },
            ],
          },
          {
            path: '/apps/insight',
            name: 'Insight',
            icon: <LineChartOutlined />,
            routes: [
              { path: '/apps/insight', name: 'Overview', icon: <DashboardOutlined /> },
              { path: '/apps/insight/catalog', name: 'AI Catalog', icon: <AppstoreOutlined /> },
            ],
          },
          {
            path: '/apps/field',
            name: 'Field',
            icon: <EnvironmentOutlined />,
            routes: [
              { path: '/apps/field', name: 'Overview', icon: <DashboardOutlined /> },
              { path: '/apps/field/catalog', name: 'AI Catalog', icon: <AppstoreOutlined /> },
            ],
          },
          {
            path: '/apps/access',
            name: 'Access Intelligence',
            icon: <SafetyOutlined />,
            routes: [
              { path: '/apps/access', name: 'Overview', icon: <DashboardOutlined /> },
              { path: '/apps/access/catalog', name: 'AI Catalog', icon: <AppstoreOutlined /> },
            ],
          },
          {
            path: '/apps/afford',
            name: 'Afford',
            icon: <DollarOutlined />,
            routes: [
              { path: '/apps/afford', name: 'Overview', icon: <DashboardOutlined /> },
              { path: '/apps/afford/catalog', name: 'AI Catalog', icon: <AppstoreOutlined /> },
            ],
          },
          {
            path: '/apps/outcomes',
            name: 'Outcomes',
            icon: <HeartOutlined />,
            routes: [
              { path: '/apps/outcomes', name: 'Overview', icon: <DashboardOutlined /> },
              { path: '/apps/outcomes/catalog', name: 'AI Catalog', icon: <AppstoreOutlined /> },
            ],
          },
          {
            path: '/apps/finance',
            name: 'Finance',
            icon: <FundOutlined />,
            routes: [
              { path: '/apps/finance', name: 'Overview', icon: <DashboardOutlined /> },
              { path: '/apps/finance/catalog', name: 'AI Catalog', icon: <AppstoreOutlined /> },
            ],
          },
          {
            path: '/apps/engage',
            name: 'Engage',
            icon: <MessageOutlined />,
            routes: [
              { path: '/apps/engage', name: 'Overview', icon: <DashboardOutlined /> },
              { path: '/apps/engage/catalog', name: 'AI Catalog', icon: <AppstoreOutlined /> },
            ],
          },
          {
            path: '/apps/channel',
            name: 'Channel',
            icon: <SendOutlined />,
            routes: [
              { path: '/apps/channel', name: 'Overview', icon: <DashboardOutlined /> },
              { path: '/apps/channel/catalog', name: 'AI Catalog', icon: <AppstoreOutlined /> },
            ],
          },
          // ── Section 3: Operations ──────────────────────────────────────
          { path: '/queues', name: 'Queues', icon: <InboxOutlined /> },
          { path: '/monitoring', name: 'Monitoring', icon: <MonitorOutlined /> },
          { path: '/lineage', name: 'Lineage', icon: <AuditOutlined /> },
          { path: '/analytics', name: 'Cost & Usage', icon: <BarChartOutlined /> },
          { path: '/models', name: 'Models', icon: <ExperimentOutlined /> },
          { path: '/prompts', name: 'Prompts', icon: <FileTextOutlined /> },
          { path: '/audit', name: 'Audit', icon: <LockOutlined /> },
        ],
      }}
      menuItemRender={(item, dom) => (
        <div onClick={() => item.path && navigate(item.path)}>{dom}</div>
      )}
      subMenuItemRender={(item, dom) => (
        <div onClick={() => item.path && navigate(item.path)}>{dom}</div>
      )}
      headerContentRender={() => (
        <Space style={{ marginLeft: 16 }}>
          <Select
            value={selectedProgrammeId ?? ''}
            options={programmeOptions}
            onChange={(v) => setSelectedProgrammeId(v || undefined)}
            style={{ width: 220 }}
            placeholder="Filter by Programme"
          />
        </Space>
      )}
      avatarProps={false}
      actionsRender={() => [
        <Button
          key="theme"
          type="text"
          icon={isDark ? <SunOutlined /> : <MoonOutlined />}
          onClick={toggleTheme}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        />,
        <Space key="user-info" align="center">
          <Tag color={roleTagColor}>{primaryRole}</Tag>
          <Dropdown menu={{ items: userMenuItems }} trigger={['click']}>
            <Button type="text" style={{ padding: '0 8px', height: 'auto' }}>
              <Space>
                <Avatar
                  size="small"
                  src={avatarUrl ?? undefined}
                  style={{
                    backgroundColor: avatarUrl ? undefined : '#1677ff',
                    fontSize: 12,
                  }}
                >
                  {!avatarUrl && initials}
                </Avatar>
                <span>{displayName}</span>
              </Space>
            </Button>
          </Dropdown>
        </Space>,
      ]}
      contentStyle={{ padding: 24 }}
    >
      <Outlet />
    </ProLayout>
  );
};

export default AppShellLayout;
