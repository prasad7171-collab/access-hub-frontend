/**
 * ServiceRegistryPage — Full searchable, filterable card grid of all registered AI services
 * grouped by application. Click a card to navigate to its module detail page.
 */
import React, { useMemo, useState } from 'react';
import {
  Row,
  Col,
  Card,
  Tag,
  Input,
  Select,
  Badge,
  Spin,
  Alert,
  Avatar,
  Typography,
  Collapse,
  Statistic,
} from 'antd';
import {
  AppstoreOutlined,
  SearchOutlined,
  FileTextOutlined,
  BulbOutlined,
  NodeIndexOutlined,
  RobotOutlined,
  SafetyOutlined,
  FileProtectOutlined,
  FileSearchOutlined,
  MessageOutlined,
  CopyOutlined,
  AuditOutlined,
  SoundOutlined,
  CheckSquareOutlined,
  EditOutlined,
  WarningOutlined,
  BellOutlined,
  ReadOutlined,
  AlertOutlined,
  FundOutlined,
  LineChartOutlined,
  TrophyOutlined,
  StopOutlined,
  BarChartOutlined,
  AimOutlined,
  ExclamationCircleOutlined,
  LinkOutlined,
  PercentageOutlined,
  RadarChartOutlined,
  DollarOutlined,
  GiftOutlined,
  SyncOutlined,
  HeartOutlined,
  DisconnectOutlined,
  ExperimentOutlined,
  TeamOutlined,
  ClockCircleOutlined,
  FallOutlined,
  SwapOutlined,
  FileExcelOutlined,
  PieChartOutlined,
  SendOutlined,
  FilterOutlined,
  RiseOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useServiceRegistrations } from '@/hooks/useServiceRegistrations';
import type { ServiceRegistration } from '@/api/types';

const { Text } = Typography;

const ICON_MAP: Record<string, React.ReactNode> = {
  FileTextOutlined: <FileTextOutlined />,
  ThunderboltOutlined: <ThunderboltOutlined />,
  BulbOutlined: <BulbOutlined />,
  NodeIndexOutlined: <NodeIndexOutlined />,
  RobotOutlined: <RobotOutlined />,
  SafetyOutlined: <SafetyOutlined />,
  FileProtectOutlined: <FileProtectOutlined />,
  FileSearchOutlined: <FileSearchOutlined />,
  MessageOutlined: <MessageOutlined />,
  CopyOutlined: <CopyOutlined />,
  AuditOutlined: <AuditOutlined />,
  SoundOutlined: <SoundOutlined />,
  CheckSquareOutlined: <CheckSquareOutlined />,
  EditOutlined: <EditOutlined />,
  WarningOutlined: <WarningOutlined />,
  BellOutlined: <BellOutlined />,
  SearchOutlined: <SearchOutlined />,
  ReadOutlined: <ReadOutlined />,
  AlertOutlined: <AlertOutlined />,
  FundOutlined: <FundOutlined />,
  LineChartOutlined: <LineChartOutlined />,
  TrophyOutlined: <TrophyOutlined />,
  StopOutlined: <StopOutlined />,
  BarChartOutlined: <BarChartOutlined />,
  AimOutlined: <AimOutlined />,
  ExclamationCircleOutlined: <ExclamationCircleOutlined />,
  LinkOutlined: <LinkOutlined />,
  PercentageOutlined: <PercentageOutlined />,
  RadarChartOutlined: <RadarChartOutlined />,
  DollarOutlined: <DollarOutlined />,
  GiftOutlined: <GiftOutlined />,
  SyncOutlined: <SyncOutlined />,
  HeartOutlined: <HeartOutlined />,
  DisconnectOutlined: <DisconnectOutlined />,
  ExperimentOutlined: <ExperimentOutlined />,
  TeamOutlined: <TeamOutlined />,
  ClockCircleOutlined: <ClockCircleOutlined />,
  FallOutlined: <FallOutlined />,
  SwapOutlined: <SwapOutlined />,
  FileExcelOutlined: <FileExcelOutlined />,
  PieChartOutlined: <PieChartOutlined />,
  SendOutlined: <SendOutlined />,
  FilterOutlined: <FilterOutlined />,
  RiseOutlined: <RiseOutlined />,
};

const CATEGORY_COLORS: Record<string, string> = {
  SCORING: 'blue',
  DETECTION: 'red',
  RECOMMENDATION: 'green',
  GENERATION: 'purple',
  OPTIMIZATION: 'orange',
  ANALYTICS: 'cyan',
  AUTOMATION: 'gold',
};

const APP_COLORS: Record<string, string> = {
  'core':     '#2563eb',
  'hcp':      '#7c3aed',
  'patient':  '#0891b2',
  'insight':  '#ea580c',
  'field':    '#0d9488',
  'access':   '#6366f1',
  'channel':  '#c026d3',
  'afford':   '#059669',
  'outcomes': '#10b981',
  'finance':  '#dc2626',
  'engage':   '#d97706',
};

const appSlug = (appName: string): string =>
  appName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

const moduleSlug = (moduleKey: string): string => {
  const part = moduleKey.includes('.') ? moduleKey.split('.').pop()! : moduleKey;
  return part.replace(/_/g, '-');
};

const ServiceRegistryPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedApp, setSelectedApp] = useState<string | undefined>(undefined);
  const [searchText, setSearchText] = useState('');

  const { data, isLoading, isError, error } = useServiceRegistrations();

  const allServices = useMemo(() => data?.items ?? [], [data]);

  const appNames = useMemo(() => {
    const names = new Set(allServices.map((m) => m.app_name));
    return Array.from(names).sort();
  }, [allServices]);

  const categories = useMemo(() => {
    const cats = new Set(allServices.map((m) => m.category));
    return Array.from(cats);
  }, [allServices]);

  const filteredServices = useMemo(() => {
    let result = allServices;
    if (selectedApp) {
      result = result.filter((m) => m.app_name === selectedApp);
    }
    if (searchText.trim()) {
      const q = searchText.trim().toLowerCase();
      result = result.filter(
        (m) =>
          m.display_name.toLowerCase().includes(q) ||
          (m.description ?? '').toLowerCase().includes(q) ||
          m.module_key.toLowerCase().includes(q),
      );
    }
    return result;
  }, [allServices, selectedApp, searchText]);

  const groupedServices = useMemo(() => {
    const groups: Record<string, ServiceRegistration[]> = {};
    for (const mod of filteredServices) {
      if (!groups[mod.app_name]) groups[mod.app_name] = [];
      groups[mod.app_name].push(mod);
    }
    for (const key of Object.keys(groups)) {
      groups[key].sort((a, b) => a.display_name.localeCompare(b.display_name));
    }
    return groups;
  }, [filteredServices]);

  const sortedAppKeys = useMemo(
    () => Object.keys(groupedServices).sort(),
    [groupedServices],
  );

  if (isError) {
    return (
      <Alert
        type="error"
        message="Failed to load service registrations"
        description={error instanceof Error ? error.message : 'An error occurred.'}
        showIcon
      />
    );
  }

  return (
    <div>
      {/* Header */}
      <h2 style={{ margin: 0, marginBottom: 4 }}>AI Service Registry</h2>
      <p style={{ color: '#8c8c8c', marginBottom: 24 }}>
        Browse all registered AI services across Hub applications
      </p>

      {/* Statistics Row */}
      {isLoading ? (
        <div style={{ textAlign: 'center', padding: 24 }}>
          <Spin />
        </div>
      ) : (
        <>
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            <Col xs={8} sm={8} lg={4}>
              <Card size="small">
                <Statistic
                  title="Total Services"
                  value={allServices.length}
                  valueStyle={{ color: '#2563eb' }}
                />
              </Card>
            </Col>
            <Col xs={8} sm={8} lg={4}>
              <Card size="small">
                <Statistic
                  title="Applications"
                  value={appNames.length}
                  valueStyle={{ color: '#7c3aed' }}
                />
              </Card>
            </Col>
            <Col xs={8} sm={8} lg={4}>
              <Card size="small">
                <Statistic
                  title="Categories"
                  value={categories.length}
                  valueStyle={{ color: '#0891b2' }}
                />
              </Card>
            </Col>
          </Row>

          {/* Filter Bar */}
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            <Col xs={24} sm={12} md={8}>
              <Select
                style={{ width: '100%' }}
                placeholder="Filter by Application"
                allowClear
                value={selectedApp}
                onChange={(v) => setSelectedApp(v || undefined)}
                options={appNames.map((name) => ({ label: name, value: name }))}
              />
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Input
                placeholder="Search services..."
                prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                allowClear
              />
            </Col>
            <Col xs={24} sm={24} md={8} style={{ display: 'flex', alignItems: 'center' }}>
              <Text type="secondary">
                Showing {filteredServices.length} of {allServices.length} services
              </Text>
            </Col>
          </Row>

          {/* Grouped Service Cards */}
          {sortedAppKeys.length === 0 ? (
            <Alert type="info" message="No services match the current filters." showIcon />
          ) : (
            <Collapse
              defaultActiveKey={sortedAppKeys}
              ghost
              items={sortedAppKeys.map((appName) => {
                const services = groupedServices[appName];
                const appColor = APP_COLORS[appName] || '#8c8c8c';
                return {
                  key: appName,
                  label: (
                    <span style={{ fontWeight: 600, fontSize: 16 }}>
                      <Avatar
                        size={28}
                        style={{
                          backgroundColor: `${appColor}15`,
                          color: appColor,
                          marginRight: 10,
                          verticalAlign: 'middle',
                        }}
                        icon={<AppstoreOutlined />}
                      />
                      {appName}
                      <Tag style={{ marginLeft: 10 }} color={appColor}>
                        {services.length} service{services.length !== 1 ? 's' : ''}
                      </Tag>
                    </span>
                  ),
                  children: (
                    <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
                      {services.map((mod) => {
                        const iconNode =
                          mod.icon && ICON_MAP[mod.icon]
                            ? ICON_MAP[mod.icon]
                            : <AppstoreOutlined />;
                        const catColor = CATEGORY_COLORS[mod.category] || 'default';

                        return (
                          <Col xs={24} sm={12} lg={8} xl={6} key={mod.service_id}>
                            <Badge.Ribbon
                              text={mod.enabled ? 'Enabled' : 'Disabled'}
                              color={mod.enabled ? 'green' : 'default'}
                            >
                              <Card
                                size="small"
                                hoverable
                                style={{ height: '100%', cursor: 'pointer' }}
                                styles={{ body: { padding: 16 } }}
                                onClick={() =>
                                  navigate(
                                    `/apps/${appSlug(mod.app_name)}/${moduleSlug(mod.module_key)}`,
                                  )
                                }
                              >
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: 12,
                                    marginBottom: 12,
                                  }}
                                >
                                  <Avatar
                                    size={40}
                                    style={{
                                      backgroundColor: `${appColor}15`,
                                      color: appColor,
                                      flexShrink: 0,
                                      fontSize: 18,
                                    }}
                                    icon={iconNode}
                                  />
                                  <div style={{ minWidth: 0 }}>
                                    <div
                                      style={{
                                        fontWeight: 600,
                                        fontSize: 14,
                                        marginBottom: 4,
                                        lineHeight: 1.3,
                                      }}
                                    >
                                      {mod.display_name}
                                    </div>
                                    <Tag color={catColor} style={{ fontSize: 11 }}>
                                      {mod.category}
                                    </Tag>
                                    {mod.execution_pattern && (
                                      <Tag
                                        style={{ fontSize: 11, marginTop: 4 }}
                                        color="default"
                                      >
                                        {mod.execution_pattern}
                                      </Tag>
                                    )}
                                  </div>
                                </div>
                                <div
                                  style={{
                                    color: '#595959',
                                    fontSize: 13,
                                    lineHeight: 1.5,
                                    minHeight: 40,
                                  }}
                                >
                                  {mod.description || (
                                    <Text type="secondary" italic>
                                      No description
                                    </Text>
                                  )}
                                </div>
                              </Card>
                            </Badge.Ribbon>
                          </Col>
                        );
                      })}
                    </Row>
                  ),
                };
              })}
            />
          )}
        </>
      )}
    </div>
  );
};

export default ServiceRegistryPage;
