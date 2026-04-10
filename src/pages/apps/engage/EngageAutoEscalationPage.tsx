/**
 * EngageAutoEscalationPage — engage.auto_escalation module detail page (DEDICATED).
 *
 * Backend result shape (AUTOMATION — actual fields returned):
 *   result.extracted_fields.trigger_type    "HighRisk" | "NoResponse" | "CopayExpiring"
 *   result.extracted_fields.severity        "High" | "Medium"
 *   result.extracted_fields.target_app      "Core" | "Field" | "Afford"
 *   result.extracted_fields.status          "pending"
 *   result.extracted_fields.created_task_id str | null
 *   result.validation_status                "escalation_triggered"
 *
 * This is a DEDICATED page — separate from engage.gap_trigger (EAES-01).
 *
 * CRM reference: engage/EscalationTriggerEventsPage.tsx
 * Visual pattern: ThunderboltOutlined icon, trigger_type / severity / status Tags,
 *   target_app badge, created_task_id copyable code
 */
import React from 'react';
import { Card, Tag, Descriptions, Button, Space, Alert, Typography } from 'antd';
import { ThunderboltOutlined, PlayCircleOutlined } from '@ant-design/icons';
import ModuleDetailLayout from '@/components/ModuleDetailLayout';
import { useAIExecute } from '@/hooks/useAIExecute';
import type { AIResponse } from '@/api/types';

const { Text } = Typography;

// ─── Types ───────────────────────────────────────────────────────────────────

interface AutoEscalationExtractedFields {
  trigger_type?: string;
  severity?: string;
  target_app?: string;
  status?: string;
  created_task_id?: string | null;
}

interface AutoEscalationResult {
  extracted_fields: AutoEscalationExtractedFields;
  validation_status?: string;
}

// ─── Config maps (from CRM EscalationTriggerEventsPage patterns) ─────────────

const TRIGGER_CONFIG: Record<string, { color: string; label: string }> = {
  HighRisk:      { color: 'red',    label: 'High Risk'      },
  NoResponse:    { color: 'orange', label: 'No Response'    },
  CopayExpiring: { color: 'gold',   label: 'Copay Expiring' },
};

const STATUS_COLOR: Record<string, string> = {
  pending:  'blue',
  sent:     'green',
  failed:   'red',
  resolved: 'purple',
};

// ─── Page component ──────────────────────────────────────────────────────────

const EngageAutoEscalationPage: React.FC = () => {
  const { mutate, data, isPending, isError, error } = useAIExecute<AutoEscalationResult>();

  const handleRun = () => {
    mutate({
      service_id: 'engage.auto_escalation',
      entity_id: 'demo-engagement-002',
      entity_type: 'engagement',
      context: {
        engagement_id: 'demo-engagement-002',
        type: 'escalation',
        status: 'active',
        patient_id: 'pat-demo-002',
        event: 'RISK_CHECK',
        engagement_risk_score: 85,
        outreach_attempts: 2,
      },
    });
  };

  const response = data as AIResponse<AutoEscalationResult> | undefined;
  const result = response?.result;
  const fields = result?.extracted_fields ?? {};
  const triggerCfg = fields.trigger_type ? TRIGGER_CONFIG[fields.trigger_type] : undefined;

  return (
    <ModuleDetailLayout
      title="Auto Escalation"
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
          Run Escalation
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
        <Card title="Escalation Details">
          <Descriptions bordered size="small" column={{ xs: 1, sm: 2 }}>

            {/* Trigger type (EAES-02) */}
            <Descriptions.Item label="Trigger Type">
              {triggerCfg ? (
                <Tag color={triggerCfg.color}>{triggerCfg.label}</Tag>
              ) : (
                <Tag>{fields.trigger_type ?? '—'}</Tag>
              )}
            </Descriptions.Item>

            {/* Severity (EAES-02) */}
            <Descriptions.Item label="Severity">
              <Tag
                color={
                  fields.severity?.toUpperCase() === 'HIGH' ? 'red' :
                  fields.severity?.toUpperCase() === 'MEDIUM' ? 'gold' : 'default'
                }
              >
                {fields.severity ?? '—'}
              </Tag>
            </Descriptions.Item>

            {/* Target app (EAES-02) */}
            <Descriptions.Item label="Target App">
              <Tag color="blue">{fields.target_app ?? '—'}</Tag>
            </Descriptions.Item>

            {/* Status (EAES-03) */}
            <Descriptions.Item label="Status">
              <Tag color={STATUS_COLOR[fields.status ?? ''] ?? 'default'}>
                {fields.status ?? '—'}
              </Tag>
            </Descriptions.Item>

            {/* Created task ID (EAES-04) */}
            <Descriptions.Item label="Task ID">
              {fields.created_task_id ? (
                <Text code copyable style={{ fontSize: 12 }}>
                  {fields.created_task_id}
                </Text>
              ) : (
                <Text type="secondary">—</Text>
              )}
            </Descriptions.Item>

            {/* Validation status (EAES-03) */}
            <Descriptions.Item label="Validation Status">
              <Tag color="green">{result.validation_status ?? '—'}</Tag>
            </Descriptions.Item>

          </Descriptions>
        </Card>
      )}
    </ModuleDetailLayout>
  );
};

export default EngageAutoEscalationPage;
