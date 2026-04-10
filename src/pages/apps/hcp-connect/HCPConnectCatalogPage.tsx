/**
 * HCPConnectCatalogPage — AI service catalog for the HCP Connect application.
 * Renders data-driven module cards from useServiceRegistrations filtered to "HCP Connect".
 */
import React from 'react';
import { Row, Col, Card, Switch, Spin, Alert, Tag, Tooltip, Typography, message } from 'antd';
import {
  AppstoreOutlined,
  ThunderboltOutlined,
  BulbOutlined,
  NodeIndexOutlined,
  RobotOutlined,
  SafetyOutlined,
  FileProtectOutlined,
  FileSearchOutlined,
  MessageOutlined,
  CopyOutlined,
  AuditOutlined,
  BellOutlined,
  SearchOutlined,
  AlertOutlined,
  FundOutlined,
  LineChartOutlined,
  TrophyOutlined,
  BarChartOutlined,
  WarningOutlined,
  ExclamationCircleOutlined,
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
  SendOutlined,
  FilterOutlined,
  RiseOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useServiceRegistrations } from '@/hooks/useServiceRegistrations';
import apiClient from '@/api/client';

const { Text } = Typography;

const APP_NAME_STRING = 'hcp';
const PAGE_APP_SLUG = 'hcp';
const APP_ACCENT = '#7c3aed';

const ICON_MAP: Record<string, React.ReactNode> = {
  AppstoreOutlined: <AppstoreOutlined />,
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
  BellOutlined: <BellOutlined />,
  SearchOutlined: <SearchOutlined />,
  AlertOutlined: <AlertOutlined />,
  FundOutlined: <FundOutlined />,
  LineChartOutlined: <LineChartOutlined />,
  TrophyOutlined: <TrophyOutlined />,
  BarChartOutlined: <BarChartOutlined />,
  WarningOutlined: <WarningOutlined />,
  ExclamationCircleOutlined: <ExclamationCircleOutlined />,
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

const moduleSlug = (key: string): string => {
  const part = key.includes('.') ? key.split('.').pop()! : key;
  return part.replace(/_/g, '-');
};

const HCPConnectCatalogPage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data, isLoading, isError, error } = useServiceRegistrations(APP_NAME_STRING);

  const toggleMutation = useMutation({
    mutationFn: ({ serviceId, enabled }: { serviceId: string; enabled: boolean }) =>
      apiClient.patch(`/api/v1/service-registrations/${serviceId}`, { enabled }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['service-registrations'] });
      message.success('Module updated');
    },
    onError: () => {
      message.error('Failed to update module');
    },
  });

  const handleToggle = (serviceId: string, checked: boolean) => {
    toggleMutation.mutate({ serviceId, enabled: checked });
  };

  if (isError) {
    return (
      <Alert
        type="error"
        message="Failed to load modules"
        description={error instanceof Error ? error.message : 'An error occurred.'}
        showIcon
      />
    );
  }

  const modules = data?.items ?? [];

  return (
    <div>
      <h2 style={{ margin: 0, marginBottom: 8 }}>HCP Connect — AI Catalog</h2>
      <p style={{ color: '#8c8c8c', marginBottom: 24 }}>
        Enable and configure AI services for HCP Connect
      </p>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: 24 }}>
          <Spin />
        </div>
      ) : (
        <Row gutter={[16, 16]}>
          {modules.map((mod) => {
            const iconNode =
              mod.icon && ICON_MAP[mod.icon] ? ICON_MAP[mod.icon] : <AppstoreOutlined />;
            return (
              <Col xs={24} sm={12} lg={8} key={mod.service_id}>
                <Card
                  hoverable
                  style={{
                    borderRadius: 8,
                    borderLeft: `4px solid ${APP_ACCENT}`,
                    opacity: mod.enabled ? 1 : 0.65,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: 12,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 12,
                          background: `${APP_ACCENT}15`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 22,
                          color: APP_ACCENT,
                        }}
                      >
                        {iconNode}
                      </div>
                      <div>
                        <strong style={{ fontSize: 15 }}>{mod.display_name}</strong>
                        <div style={{ marginTop: 4, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                          <Tag
                            color={CATEGORY_COLORS[mod.category] || 'default'}
                            style={{ fontSize: 11 }}
                          >
                            {mod.category}
                          </Tag>
                          {mod.execution_pattern && (
                            <Tag style={{ fontSize: 11 }} color="default">
                              {mod.execution_pattern}
                            </Tag>
                          )}
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        flexShrink: 0,
                      }}
                    >
                      <Tooltip title="Module settings">
                        <SettingOutlined
                          style={{ fontSize: 18, color: '#8c8c8c', cursor: 'pointer' }}
                          onClick={() =>
                            navigate(`/apps/${PAGE_APP_SLUG}/${moduleSlug(mod.module_key)}`)
                          }
                        />
                      </Tooltip>
                      <Switch
                        checked={mod.enabled}
                        onChange={(checked) => handleToggle(mod.service_id, checked)}
                        loading={toggleMutation.isPending}
                      />
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: '#595959', margin: 0 }}>
                    {mod.description || (
                      <Text type="secondary" italic>
                        No description
                      </Text>
                    )}
                  </p>
                </Card>
              </Col>
            );
          })}
        </Row>
      )}
    </div>
  );
};

export default HCPConnectCatalogPage;
