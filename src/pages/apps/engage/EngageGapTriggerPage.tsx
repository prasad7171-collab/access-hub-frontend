/**
 * EngageGapTriggerPage — engage.gap_trigger module detail page (DEDICATED).
 *
 * Backend result shape (DETECTION — actual fields returned):
 *   result.detected         bool
 *   result.detection_type   "RefillOverdue" | "EnrollmentGap" | "DisengagementRisk"
 *   result.severity         "High" | "Medium"
 *   confidence              1.0 (detected) | 0.0  (envelope)
 *
 * Note: intervention_recommended is NOT in the backend response.
 * This is a DEDICATED page — separate from engage.auto_escalation (EGAP-01).
 *
 * CRM reference: engage/EscalationTriggerEventsPage.tsx
 * Visual pattern: ThunderboltOutlined icon, trigger_type + severity Tags
 */
import React from 'react';
import { Card, Tag, Row, Col, Button, Space, Alert } from 'antd';
import { ThunderboltOutlined, PlayCircleOutlined } from '@ant-design/icons';
import ModuleDetailLayout from '@/components/ModuleDetailLayout';
import { useAIExecute } from '@/hooks/useAIExecute';
import type { AIResponse } from '@/api/types';

// ─── Types ───────────────────────────────────────────────────────────────────

interface GapTriggerResult {
  detected: boolean;
  detection_type?: string;
  severity?: string;
}

// ─── Detection type labels (EGAP-02) ────────────────────────────────────────

const DETECTION_LABELS: Record<string, string> = {
  RefillOverdue:     'Refill Overdue',
  EnrollmentGap:     'Enrollment Gap',
  DisengagementRisk: 'Disengagement Risk',
};

// ─── Page component ──────────────────────────────────────────────────────────

const EngageGapTriggerPage: React.FC = () => {
  const { mutate, data, isPending, isError, error } = useAIExecute<GapTriggerResult>();

  const handleRun = () => {
    mutate({
      service_id: 'engage.gap_trigger',
      entity_id: 'demo-engagement-001',
      entity_type: 'engagement',
      context: {
        engagement_id: 'demo-engagement-001',
        type: 'outreach',
        status: 'active',
        patient_id: 'pat-demo-001',
        event: 'REFILL_CHECK',
        days_since_last_fill: 45,
        engagement_risk_score: 0.8,
      },
    });
  };

  const response = data as AIResponse<GapTriggerResult> | undefined;
  const result = response?.result;
  const detType = result?.detection_type ?? '';
  const sevColor = result?.severity?.toUpperCase() === 'HIGH' ? 'red' : 'gold';

  return (
    <ModuleDetailLayout
      title="Gap Trigger"
      icon={<ThunderboltOutlined />}
      response={response ?? null}
    >
      <Space style={{ marginBottom: 16 }}>
        <Button
          type="primary"
          icon={<PlayCircleOutlined />}
          onClick={handleRun}
          loading={isPending}
        >
          Run Detection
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

            {/* Detection type (EGAP-02) */}
            <Col xs={24} sm={8}>
              <div style={{ fontSize: 12, color: '#8c8c8c', marginBottom: 6 }}>
                Detection Type
              </div>
              <Tag
                color={result.detected ? 'red' : 'default'}
                style={{ fontSize: 13 }}
              >
                {DETECTION_LABELS[detType] ?? (detType || '—')}
              </Tag>
            </Col>

            {/* Gap status (EGAP-03) */}
            <Col xs={12} sm={8}>
              <div style={{ fontSize: 12, color: '#8c8c8c', marginBottom: 6 }}>Status</div>
              <Tag
                color={result.detected ? 'red' : 'green'}
                style={{ fontSize: 14, padding: '4px 12px' }}
              >
                {result.detected ? 'Gap Detected' : 'No Gap'}
              </Tag>
            </Col>

            {/* Severity (EGAP-02) */}
            <Col xs={12} sm={8}>
              <div style={{ fontSize: 12, color: '#8c8c8c', marginBottom: 6 }}>Severity</div>
              <Tag color={result.severity ? sevColor : 'default'} style={{ fontSize: 13 }}>
                {result.severity ?? '—'}
              </Tag>
            </Col>
          </Row>
        </Card>
      )}
    </ModuleDetailLayout>
  );
};

export default EngageGapTriggerPage;
