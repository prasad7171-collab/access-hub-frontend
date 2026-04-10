/**
 * HCPConnectCompliancePage — hcp.compliance_checks module detail page.
 *
 * Backend result shape (DETECTION):
 *   result.detected         bool
 *   result.quality_score    float 0-100
 *   result.blocked          bool  (quality_score < 70)
 *   result.fields_checked   int   (5)
 *   result.fields_passed    int
 *   result.failing_fields[] [{name: str, reason: str}]
 *   confidence              quality_score / 100  (envelope)
 *
 * CRM reference: hcp-connect/ComplianceGuardrailsPage.tsx
 * Visual pattern: AuditOutlined icon, Tag color for severity states, Table for issues
 */
import React from 'react';
import {
  Card,
  Table,
  Tag,
  Divider,
  Row,
  Col,
  Progress,
  Button,
  Space,
  Alert,
  Statistic,
} from 'antd';
import { AuditOutlined, PlayCircleOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import ModuleDetailLayout from '@/components/ModuleDetailLayout';
import { useAIExecute } from '@/hooks/useAIExecute';
import type { AIResponse } from '@/api/types';

// ─── Types ───────────────────────────────────────────────────────────────────

interface FailingField {
  name: string;
  reason: string;
}

interface ComplianceResult {
  detected: boolean;
  quality_score?: number;
  blocked?: boolean;
  fields_checked?: number;
  fields_passed?: number;
  failing_fields?: FailingField[];
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

// CRM ComplianceGuardrailsPage uses red/volcano/gold/default Tag pattern — adapted
// here to quality_score thresholds instead of per-issue severity
const scoreColor = (score: number): string => {
  if (score < 70) return '#ff4d4f';
  if (score < 90) return '#faad14';
  return '#52c41a';
};

// ─── Failing fields table columns ────────────────────────────────────────────

const failingColumns: ColumnsType<FailingField> = [
  {
    title: 'Field',
    dataIndex: 'name',
    key: 'name',
    render: (v: string) => (
      <Tag color="red">{v.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}</Tag>
    ),
  },
  {
    title: 'Reason',
    dataIndex: 'reason',
    key: 'reason',
  },
];

// ─── Page component ──────────────────────────────────────────────────────────

const HCPConnectCompliancePage: React.FC = () => {
  const { mutate, data, isPending, isError, error } = useAIExecute<ComplianceResult>();

  const handleRun = () => {
    mutate({
      service_id: 'hcp.compliance_checks',
      entity_id: 'demo-enrollment-001',
      entity_type: 'enrollment',
      context: {
        duplicate_found: false,
        npi_valid: true,
        license_active: false,
        required_docs_complete: true,
        enrollment_date_valid: true,
      },
    });
  };

  const response = data as AIResponse<ComplianceResult> | undefined;
  const result = response?.result;
  const score = result?.quality_score ?? 0;
  const passed = result?.fields_passed ?? 0;
  const checked = result?.fields_checked ?? 0;
  const failing = result?.failing_fields ?? [];

  return (
    <ModuleDetailLayout
      title="Compliance Checks"
      icon={<AuditOutlined />}
      response={response ?? null}
    >
      <Space style={{ marginBottom: 16 }}>
        <Button
          type="primary"
          icon={<PlayCircleOutlined />}
          onClick={handleRun}
          loading={isPending}
        >
          Run Check
        </Button>
      </Space>

      {isError && (
        <Alert
          type="error"
          message="Execution failed"
          description={error instanceof Error ? error.message : 'An error occurred.'}
          showIcon
          style={{ marginBottom: 16 }}
        />
      )}

      {result && (
        <>
          {/* Summary card — CRM ComplianceGuardrailsPage Card layout */}
          <Card style={{ marginBottom: 24 }}>
            <Row gutter={[24, 16]} align="middle">

              {/* Quality score progress (HCPC-01) */}
              <Col xs={24} sm={10}>
                <div style={{ fontSize: 12, color: '#8c8c8c', marginBottom: 6 }}>
                  Quality Score
                </div>
                <Progress
                  percent={Math.round(score)}
                  strokeColor={scoreColor(score)}
                  format={(p) => `${p} / 100`}
                  style={{ marginBottom: 0 }}
                />
              </Col>

              {/* Fields passed counter (HCPC-03) */}
              <Col xs={12} sm={6}>
                <Statistic
                  title="Fields"
                  value={`${passed} / ${checked} passed`}
                  valueStyle={{ fontSize: 18 }}
                />
              </Col>

              {/* Blocked tag (HCPC-02) */}
              <Col xs={12} sm={8}>
                <div style={{ fontSize: 12, color: '#8c8c8c', marginBottom: 6 }}>Status</div>
                <Tag
                  color={result.blocked ? 'red' : 'green'}
                  style={{ fontSize: 14, padding: '4px 12px' }}
                >
                  {result.blocked ? 'Blocked' : 'Passed'}
                </Tag>
              </Col>
            </Row>
          </Card>

          {failing.length > 0 && (
            <>
              <Divider orientation="left" style={{ fontSize: 13 }}>
                Failing Fields
              </Divider>

              {/* Failing fields table (HCPC-04) — [{name, reason}] */}
              <Table<FailingField>
                dataSource={failing}
                columns={failingColumns}
                rowKey="name"
                size="small"
                pagination={false}
              />
            </>
          )}

          {failing.length === 0 && result.detected === false && (
            <Alert
              type="success"
              message="All compliance checks passed"
              showIcon
            />
          )}
        </>
      )}
    </ModuleDetailLayout>
  );
};

export default HCPConnectCompliancePage;
