/**
 * FieldEscalationAlertsPage — field.escalation_alerts module detail page.
 *
 * Backend result shape (DETECTION — actual fields returned):
 *   result.detected        bool
 *   result.detection_type  "RiskThreshold"
 *   result.severity        "High" | "Medium" | "Low"
 *   confidence             1.0 (detected) | 0.0  (envelope)
 *
 * Note: composite_risk and factors are NOT passed through egestion — UI shows
 * only what the backend actually returns.
 *
 * CRM reference: field/EscalationAlertsPage.tsx
 * Visual pattern: AlertOutlined icon, severity Tag color logic (High=red, Medium=gold, Low=green)
 */
import React from 'react';
import { Card, Tag, Row, Col, Button, Space, Alert } from 'antd';
import { AlertOutlined, PlayCircleOutlined } from '@ant-design/icons';
import ModuleDetailLayout from '@/components/ModuleDetailLayout';
import { useAIExecute } from '@/hooks/useAIExecute';
import type { AIResponse } from '@/api/types';

// ─── Types ───────────────────────────────────────────────────────────────────

interface EscalationResult {
  detected: boolean;
  detection_type?: string;
  severity?: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

// CRM EscalationAlertsPage uses this exact color mapping — carried over
const severityColor = (s?: string): string => {
  if (!s) return 'default';
  const u = s.toUpperCase();
  if (u === 'HIGH') return 'red';
  if (u === 'MEDIUM') return 'gold';
  return 'green';
};

// ─── Page component ──────────────────────────────────────────────────────────

const FieldEscalationAlertsPage: React.FC = () => {
  const { mutate, data, isPending, isError, error } = useAIExecute<EscalationResult>();

  const handleRun = () => {
    mutate({
      service_id: 'field.escalation_alerts',
      entity_id: 'demo-account-001',
      entity_type: 'hcp_account',
      context: {
        account_id: 'demo-account-001',
        npi: '1234567890',
        name: 'Demo HCP Account',
        hcp_account_id: 'demo-account-001',
        denial_rate: 0.85,
        tat: 0.70,
        missing_docs: 0.60,
        sp_delay: 0.50,
        financial: 0.75,
        dropoff: 0.80,
      },
    });
  };

  const response = data as AIResponse<EscalationResult> | undefined;
  const result = response?.result;

  return (
    <ModuleDetailLayout
      title="Escalation Alerts"
      icon={<AlertOutlined />}
      response={response ?? null}
    >
      <Space style={{ marginBottom: 16 }}>
        <Button
          type="primary"
          icon={<PlayCircleOutlined />}
          onClick={handleRun}
          loading={isPending}
        >
          Run Assessment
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
        <Card>
          <Row gutter={[24, 16]}>

            {/* Alert status (FESC-02) */}
            <Col xs={24} sm={8}>
              <div style={{ fontSize: 12, color: '#8c8c8c', marginBottom: 6 }}>Alert Status</div>
              <Tag
                color={result.detected ? 'red' : 'green'}
                style={{ fontSize: 14, padding: '4px 12px' }}
              >
                {result.detected ? 'Alert Triggered' : 'No Alert'}
              </Tag>
            </Col>

            {/* Detection type (FESC-01) */}
            <Col xs={12} sm={8}>
              <div style={{ fontSize: 12, color: '#8c8c8c', marginBottom: 6 }}>Detection Type</div>
              <Tag color="default" style={{ fontSize: 13 }}>
                {result.detection_type ?? '—'}
              </Tag>
            </Col>

            {/* Severity (FESC-01) */}
            <Col xs={12} sm={8}>
              <div style={{ fontSize: 12, color: '#8c8c8c', marginBottom: 6 }}>Severity</div>
              <Tag
                color={severityColor(result.severity)}
                style={{ fontSize: 13 }}
              >
                {result.severity ?? '—'}
              </Tag>
            </Col>
          </Row>
        </Card>
      )}
    </ModuleDetailLayout>
  );
};

export default FieldEscalationAlertsPage;
