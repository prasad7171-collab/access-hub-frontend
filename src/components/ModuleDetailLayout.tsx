/**
 * ModuleDetailLayout — Reusable envelope header for all 7 module detail pages.
 *
 * Renders AIResponse envelope fields (MDET-01), result_type badge (MDET-02),
 * and programme override indicators (MDET-03).
 */
import React from 'react';
import {
  Card,
  Row,
  Col,
  Progress,
  Tag,
  Typography,
  Divider,
  Tooltip,
} from 'antd';
import {
  ClockCircleOutlined,
  SafetyOutlined,
  CodeOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import type { AIResponse, ProgrammeOverride } from '@/api/types';

const { Text, Paragraph } = Typography;

const RESULT_TYPE_CONFIG: Record<string, { label: string; color: string }> = {
  score:          { label: 'Score',          color: 'blue'   },
  detection:      { label: 'Detection',      color: 'red'    },
  recommendation: { label: 'Recommendation', color: 'green'  },
  automation:     { label: 'Automation',     color: 'gold'   },
  generation:     { label: 'Generation',     color: 'purple' },
  analytics:      { label: 'Analytics',      color: 'cyan'   },
};

const confidenceColor = (c: number): string => {
  if (c >= 0.85) return '#52c41a';
  if (c >= 0.60) return '#faad14';
  return '#ff4d4f';
};

interface ModuleDetailLayoutProps {
  response: AIResponse | null;
  programmeOverrides?: ProgrammeOverride[];
  children: React.ReactNode;
  title: string;
  icon?: React.ReactNode;
}

const ModuleDetailLayout: React.FC<ModuleDetailLayoutProps> = ({
  response,
  programmeOverrides = [],
  children,
  title,
  icon,
}) => {
  const rtConfig = response
    ? (RESULT_TYPE_CONFIG[response.result_type] ?? { label: response.result_type, color: 'default' })
    : null;

  return (
    <div>
      <h2 style={{ margin: 0, marginBottom: 24 }}>
        {icon && <span style={{ marginRight: 8 }}>{icon}</span>}
        {title}
      </h2>

      {response && (
        <Card
          size="small"
          style={{ marginBottom: 24, background: '#fafafa', borderColor: '#d9d9d9' }}
          title={
            <span>
              Execution Result
              {rtConfig && (
                <Tag color={rtConfig.color} style={{ marginLeft: 8 }}>
                  {rtConfig.label}
                </Tag>
              )}
            </span>
          }
        >
          <Row gutter={[24, 12]}>
            <Col xs={24} sm={12} md={6}>
              <Text type="secondary" style={{ fontSize: 12 }}>Confidence</Text>
              <div style={{ marginTop: 4 }}>
                <Progress
                  percent={Math.round(response.confidence * 100)}
                  size="small"
                  strokeColor={confidenceColor(response.confidence)}
                  format={(p) => `${p}%`}
                />
              </div>
            </Col>

            <Col xs={12} sm={6} md={4}>
              <Text type="secondary" style={{ fontSize: 12 }}>
                <ClockCircleOutlined style={{ marginRight: 4 }} />
                Time
              </Text>
              <div style={{ marginTop: 4, fontWeight: 600 }}>
                {response.execution_time_ms.toFixed(1)} ms
              </div>
            </Col>

            <Col xs={12} sm={6} md={4}>
              <Text type="secondary" style={{ fontSize: 12 }}>
                <SafetyOutlined style={{ marginRight: 4 }} />
                Engine
              </Text>
              <div style={{ marginTop: 4 }}>
                <Tag>{response.engine}</Tag>
              </div>
            </Col>

            <Col xs={12} sm={6} md={4}>
              <Text type="secondary" style={{ fontSize: 12 }}>
                <CodeOutlined style={{ marginRight: 4 }} />
                Schema
              </Text>
              <div style={{ marginTop: 4 }}>
                <Tag>v{response.schema_version}</Tag>
              </div>
            </Col>

            <Col xs={24} sm={12} md={6}>
              <Text type="secondary" style={{ fontSize: 12 }}>
                <InfoCircleOutlined style={{ marginRight: 4 }} />
                Execution ID
              </Text>
              <div style={{ marginTop: 4 }}>
                <Text code style={{ fontSize: 11 }} copyable>
                  {response.execution_id}
                </Text>
              </div>
            </Col>
          </Row>

          {response.explanation && (
            <>
              <Divider style={{ margin: '12px 0' }} />
              <Paragraph style={{ margin: 0, fontSize: 13, color: '#595959' }}>
                {response.explanation}
              </Paragraph>
            </>
          )}

          {programmeOverrides.length > 0 && (
            <>
              <Divider style={{ margin: '12px 0' }} />
              <Text type="warning" style={{ fontSize: 12 }}>
                Programme overrides active:
              </Text>
              <div style={{ marginTop: 4, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {programmeOverrides.map((ov) => (
                  <Tooltip
                    key={ov.field}
                    title={`Default: ${String(ov.default_value)} → Programme: ${String(ov.effective_value)}`}
                  >
                    <Tag color="orange" style={{ cursor: 'help' }}>
                      {ov.field}: {String(ov.effective_value)}
                    </Tag>
                  </Tooltip>
                ))}
              </div>
            </>
          )}
        </Card>
      )}

      {children}
    </div>
  );
};

export default ModuleDetailLayout;
