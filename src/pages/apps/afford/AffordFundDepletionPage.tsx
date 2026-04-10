/**
 * AffordFundDepletionPage — afford.fund_depletion module detail page.
 *
 * Backend result shape (DETECTION — actual fields returned):
 *   result.detected        bool
 *   result.detection_type  "FundDepletion"
 *   result.severity        "Critical" | "High" | "Medium" | "Low"
 *   confidence             1.0 (detected) | 0.0  (envelope)
 *
 * Note: estimated_closure_date and depletion_probability are NOT in the backend
 * response — UI shows only what the backend returns.
 *
 * CRM reference: afford/FundDepletionAlertsPage.tsx
 * Visual pattern: WarningOutlined icon, severity color tiers
 */
import React from 'react';
import { Card, Tag, Row, Col, Button, Space, Alert } from 'antd';
import { WarningOutlined, PlayCircleOutlined } from '@ant-design/icons';
import ModuleDetailLayout from '@/components/ModuleDetailLayout';
import { useAIExecute } from '@/hooks/useAIExecute';
import type { AIResponse } from '@/api/types';

// ─── Types ───────────────────────────────────────────────────────────────────

interface FundDepletionResult {
  detected: boolean;
  detection_type?: string;
  severity?: string;
}

// ─── Severity config (AFFD-03 — matches backend threshold tiers) ─────────────

const SEVERITY_CONFIG: Record<string, { color: string; bg: string; days: string }> = {
  Critical: { color: '#dc2626', bg: '#fef2f2', days: '< 30 days remaining' },
  High:     { color: '#ea580c', bg: '#fff7ed', days: '30–59 days remaining' },
  Medium:   { color: '#d97706', bg: '#fffbeb', days: '60–89 days remaining' },
  Low:      { color: '#16a34a', bg: '#f0fdf4', days: '90+ days remaining'   },
};

// ─── Page component ──────────────────────────────────────────────────────────

const AffordFundDepletionPage: React.FC = () => {
  const { mutate, data, isPending, isError, error } = useAIExecute<FundDepletionResult>();

  const handleRun = () => {
    mutate({
      service_id: 'afford.fund_depletion',
      entity_id: 'demo-foundation-001',
      entity_type: 'engagement',
      context: {
        foundation_id: 'fnd-demo-001',
        name: 'Demo Foundation',
        fund_type: 'patient_assistance',
        days_remaining: 25,
      },
    });
  };

  const response = data as AIResponse<FundDepletionResult> | undefined;
  const result = response?.result;
  const sev = result?.severity ?? '';
  const sevCfg = SEVERITY_CONFIG[sev];

  return (
    <ModuleDetailLayout
      title="Fund Depletion"
      icon={<WarningOutlined />}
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
          <Row gutter={[24, 16]} align="middle">

            {/* Severity badge (AFFD-01) */}
            <Col xs={24} sm={8} style={{ textAlign: 'center' }}>
              {sevCfg ? (
                <div
                  style={{
                    display: 'inline-flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '16px 28px',
                    borderRadius: 8,
                    border: `2px solid ${sevCfg.color}`,
                    background: sevCfg.bg,
                  }}
                >
                  <span style={{ fontSize: 22, fontWeight: 700, color: sevCfg.color }}>
                    {sev}
                  </span>
                  <span style={{ fontSize: 12, color: sevCfg.color, marginTop: 4 }}>
                    {sevCfg.days}
                  </span>
                </div>
              ) : (
                <Tag style={{ fontSize: 14 }}>{sev || '—'}</Tag>
              )}
            </Col>

            {/* Alert status (AFFD-02) */}
            <Col xs={12} sm={8}>
              <div style={{ fontSize: 12, color: '#8c8c8c', marginBottom: 6 }}>Alert Status</div>
              <Tag
                color={result.detected ? 'red' : 'green'}
                style={{ fontSize: 14, padding: '4px 12px' }}
              >
                {result.detected ? 'Fund Alert Active' : 'Fund Healthy'}
              </Tag>
            </Col>

            {/* Detection type (AFFD-02) */}
            <Col xs={12} sm={8}>
              <div style={{ fontSize: 12, color: '#8c8c8c', marginBottom: 6 }}>Detection Type</div>
              <Tag color="orange" style={{ fontSize: 13 }}>
                {result.detection_type ?? '—'}
              </Tag>
            </Col>
          </Row>
        </Card>
      )}
    </ModuleDetailLayout>
  );
};

export default AffordFundDepletionPage;
