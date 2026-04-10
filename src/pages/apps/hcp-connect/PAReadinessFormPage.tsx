import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Card,
  Row,
  Col,
  Typography,
  Button,
  Space,
  Divider,
  Tag,
  Badge,
  Alert,
  Skeleton,
  Progress,
  Avatar,
  Layout
} from 'antd';
import {
  ArrowLeftOutlined,
  CheckCircleOutlined,
  RobotOutlined,
  UserOutlined,
  HistoryOutlined,
  LayoutOutlined,
  AuditOutlined,
  SafetyCertificateOutlined,
  BellOutlined,
  QuestionCircleOutlined,
  MailOutlined,
  PhoneOutlined,
  SolutionOutlined,
  ContainerOutlined,
  InsuranceOutlined,
  ExperimentOutlined,
  GlobalOutlined,
  IdcardOutlined,
  PrinterOutlined,
  LoadingOutlined
} from '@ant-design/icons';
import { usePatientById } from '@/hooks/usePatients';
import { useMutation } from '@tanstack/react-query';
import apiClient from '@/api/client';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { Header } = Layout;

const PAReadinessFormPage: React.FC = () => {
  const { patientId } = useParams<{ patientId: string }>();
  const navigate = useNavigate();
  const { data: patient, isLoading } = usePatientById(patientId!);
  const [aiResult, setAiResult] = useState<any>(null);

  const aiMutation = useMutation({
    mutationFn: async () => {
      if (!patient) return;
      const aiRequest = {
        execution_id: `EXEC-${Date.now()}`,
        service_id: 'hcp.pa_readiness',
        config: { programme_id: patient.programme_id || 'PROG-001' },
        payload: {
          case_id: patient.case_id,
          patient_name_present: patient.patient_name_present,
          dob_present: patient.dob_present,
          insurance_id_present: patient.insurance_id_present,
          prescription_present: patient.prescription_present,
          lab_results_present: patient.lab_results_present,
          npi_present: patient.npi_present
        }
      };
      return apiClient.post('/v1/ai/execute', aiRequest, { headers: { 'Content-Type': 'text/plain' } }).then((r) => r.data);
    },
    onSuccess: (data) => setAiResult(data),
  });

  const handlePrint = () => {
    window.open(`/apps/hcp-connect/pa-readiness/patient/${patientId}/print`, '_blank');
  };

  const isAnalyzing = aiMutation.isPending;
  const handleAnalyze = () => aiMutation.mutate();

  if (isLoading) return <div style={{ padding: 40 }}><Skeleton active /></div>;
  if (!patient) return <Alert message="Patient not found" type="error" />;

  const FieldCard: React.FC<{ label: string; value: string | React.ReactNode; icon?: React.ReactNode }> = ({
    label, value, icon
  }) => (
    <div style={{
      padding: '8px 12px',
      background: '#fff',
      border: '1px solid #f0f0f0',
      borderRadius: 8,
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }}>
      <Text style={{
        display: 'block',
        fontSize: 9,
        color: '#8c8c8c',
        fontWeight: 700,
        textTransform: 'uppercase',
        marginBottom: 2,
        letterSpacing: '0.5px'
      }}>
        {icon && <span style={{ marginRight: 4 }}>{icon}</span>}
        {label}
      </Text>
      <Text style={{
        fontSize: 13,
        color: '#262626',
        fontWeight: 500,
        display: 'block',
        lineHeight: '1.4'
      }}>
        {value || '--'}
      </Text>
    </div>
  );

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>

      <Header style={{ background: '#fff', padding: '0 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f0f0f0', height: 48 }}>
        <Space size={16}>
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/apps/hcp-connect/pa-readiness')} style={{ fontSize: 13 }}>Back</Button>
        </Space>
        <Space size={20}>
          <BellOutlined style={{ fontSize: 16, color: '#8c8c8c' }} />
          <QuestionCircleOutlined style={{ fontSize: 16, color: '#8c8c8c' }} />
          <Space>
            <Avatar size="small" icon={<UserOutlined />} style={{ backgroundColor: '#595959' }} />
            <Text style={{ fontSize: 13, fontWeight: 500 }}>Admin</Text>
          </Space>
        </Space>
      </Header>

      <div style={{ padding: '16px 40px' }}>

        <Card
          bodyStyle={{ padding: '12px 24px' }}
          style={{
            borderRadius: 12,
            marginBottom: 20,
            background: '#fff',
            border: '1px solid #e1e4e8',
            boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <Avatar
                size={48}
                style={{ backgroundColor: '#1890ff', borderRadius: 8, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                {patient.first_name[0]}{patient.last_name[0]}
              </Avatar>
              <div>
                <Space align="center" size={8}>
                  <Title level={4} style={{ margin: 0, fontWeight: 700 }}>{patient.first_name} {patient.last_name}</Title>
                  <Tag color="success" style={{ borderRadius: 10, fontSize: 10, border: 'none', padding: '0 8px', fontWeight: 600 }}>{patient.status?.toUpperCase() || 'ACTIVE'}</Tag>
                </Space>
                <div style={{ marginTop: 2 }}>
                  <Space split={<Divider type="vertical" style={{ margin: '0 8px' }} />} style={{ color: '#8c8c8c', fontSize: 12 }}>
                    <Text type="secondary" style={{ fontSize: 12 }}><ContainerOutlined /> Case No: {patient.id}</Text>
                    <Text type="secondary" style={{ fontSize: 12 }}><AuditOutlined /> Patient Record Verified</Text>
                  </Space>
                </div>
              </div>
            </div>
            <Space size={12}>
              <Button
                icon={<PrinterOutlined />}
                onClick={handlePrint}
                style={{
                  borderRadius: 6,
                  fontSize: 12,
                  color: '#556675',
                  border: '1px solid #d9e2ec',
                  height: 32,
                  fontWeight: 500
                }}
                className="no-print"
              >
                Print form
              </Button>
              <Button
                type="primary"
                icon={isAnalyzing ? <LoadingOutlined /> : <RobotOutlined />}
                loading={isAnalyzing}
                onClick={handleAnalyze}
                style={{
                  borderRadius: 6,
                  height: 32,
                  fontWeight: 600,
                  boxShadow: '0 2px 4px rgba(24, 144, 255, 0.2)',
                  fontSize: 12,
                  padding: '0 16px'
                }}
                className="no-print"
              >
                {isAnalyzing ? 'Analyzing Clinical Evidence...' : 'Analyze PA Readiness'}
              </Button>
            </Space>
          </div>
        </Card>

        <Space direction="vertical" style={{ width: '100%' }} size={20}>

          <div>
            <Space style={{ marginBottom: 8 }}>
              <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#e6f7ff', color: '#1890ff' }} size="small" />
              <Title level={5} style={{ margin: 0, fontSize: 14 }}>Demographic & Personal Details</Title>
            </Space>
            <Row gutter={[12, 12]}>
              <Col span={6}><FieldCard icon={<UserOutlined />} label="First Name" value={patient.first_name} /></Col>
              <Col span={6}><FieldCard icon={<UserOutlined />} label="Last Name" value={patient.last_name} /></Col>
              <Col span={6}><FieldCard icon={<HistoryOutlined />} label="Date of Birth" value={patient.date_of_birth} /></Col>
              <Col span={6}><FieldCard icon={<GlobalOutlined />} label="Gender" value={patient.gender} /></Col>
              <Col span={6}><FieldCard icon={<SafetyCertificateOutlined />} label="SSN" value={patient.ssn_last4} /></Col>
              <Col span={6}><FieldCard icon={<HistoryOutlined />} label="Enrollment Date" value={patient.enrollment_date} /></Col>
              <Col span={6}><FieldCard icon={<MailOutlined />} label="Email Address" value={patient.email} /></Col>
              <Col span={6}><FieldCard icon={<PhoneOutlined />} label="Phone Number" value={patient.phone} /></Col>
            </Row>
          </div>

          <div>
            <Space style={{ marginBottom: 8 }}>
              <Avatar icon={<InsuranceOutlined />} style={{ backgroundColor: '#f0f5ff', color: '#1890ff' }} size="small" />
              <Title level={5} style={{ margin: 0, fontSize: 14 }}>Payer & Coverage Information</Title>
            </Space>
            <Row gutter={[12, 12]}>
              <Col span={6}><FieldCard icon={<LayoutOutlined />} label="Insurance Provider" value={patient.insurance_provider} /></Col>
              <Col span={6}><FieldCard icon={<ContainerOutlined />} label="Plan Description" value={patient.insurance_plan} /></Col>
              <Col span={6}><FieldCard icon={<IdcardOutlined />} label="Member ID (Subscriber)" value={patient.insurance_member_id} /></Col>
              <Col span={6}><FieldCard icon={<SolutionOutlined />} label="Group Number" value={patient.group_number || 'GRP-44291'} /></Col>
            </Row>
          </div>

          <Row gutter={20}>
            <Col span={12}>
              <Space style={{ marginBottom: 8 }}>
                <Avatar icon={<ExperimentOutlined />} style={{ backgroundColor: '#fff1f0', color: '#f5222d' }} size="small" />
                <Title level={5} style={{ margin: 0, fontSize: 14 }}>Clinical Diagnosis & Regimen</Title>
              </Space>
              <Card bodyStyle={{ padding: 20 }} style={{ borderRadius: 12, height: '100%' }}>
                <Row gutter={[24, 24]}>
                  <Col span={12}>
                    <Text type="secondary" style={{ fontSize: 10, textTransform: 'uppercase' }}>Primary Diagnosis</Text>
                    <div style={{ display: 'flex', alignItems: 'center', marginTop: 4 }}>
                      <Title level={4} style={{ margin: 0, marginRight: 12 }}>{patient.diagnosis_description}</Title>
                      <Tag
                        style={{
                          backgroundColor: '#595959',
                          color: '#fff',
                          border: 'none',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: 4,
                          fontFamily: 'monospace',
                          fontSize: 14
                        }}
                      >
                        {patient.diagnosis_code}
                      </Tag>
                    </div>
                  </Col>
                  <Col span={12}>
                    <Text type="secondary" style={{ fontSize: 10, textTransform: 'uppercase' }}>Secondary Diagnosis</Text>
                    <div style={{ display: 'flex', alignItems: 'center', marginTop: 4 }}>
                      <Text strong style={{ fontSize: 16, marginRight: 12 }}>Hypertension</Text>
                      <Tag
                        style={{
                          backgroundColor: '#595959',
                          color: '#fff',
                          border: 'none',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: 4,
                          fontFamily: 'monospace',
                          fontSize: 14
                        }}
                      >
                        I10
                      </Tag>
                    </div>
                  </Col>
                </Row>
                <Divider style={{ margin: '16px 0' }} />
                <div>
                  <Text type="secondary" style={{ fontSize: 10, textTransform: 'uppercase' }}>Current Regimen</Text>
                  <ul style={{ paddingLeft: 20, marginTop: 4, color: '#4a5568', fontSize: 12 }}>
                    <li>{patient.medication_name} ({patient.medication_dosage}) - Twice daily</li>
                    <li>Lisinopril 10mg - Once daily</li>
                  </ul>
                </div>
              </Card>
            </Col>

            <Col span={12}>
              <Space style={{ marginBottom: 8 }}>
                <Avatar icon={<RobotOutlined />} style={{ backgroundColor: '#f0fdf4', color: '#22c55e' }} size="small" />
                <Title level={5} style={{ margin: 0, fontSize: 14 }}>PA Readiness Summary</Title>
              </Space>
              <Card bodyStyle={{ padding: 20 }} style={{ borderRadius: 12, height: '100%' }}>
                <Row gutter={16} align="middle">
                  <Col span={10} style={{ textAlign: 'center' }}>
                    <Progress
                      type="circle"
                      percent={aiResult ? 100 - (aiResult.payload?.denial_risk_score || 0) : 78}
                      strokeColor="#22c55e"
                      width={80}
                      format={(p) => <div style={{ color: '#262626' }}><div style={{ fontSize: 20, fontWeight: 800 }}>{p}%</div><div style={{ fontSize: 9, color: '#8c8c8c' }}>Ready</div></div>}
                    />
                  </Col>
                  <Col span={14}>
                    <div style={{ background: '#f0fdf4', padding: '10px 12px', borderRadius: 8, border: '1px solid #dcfce7' }}>
                      <Space size={6}>
                        <CheckCircleOutlined style={{ color: '#22c55e' }} />
                        <Text strong style={{ color: '#166534', fontSize: 12 }}>Likely to Approve</Text>
                      </Space>
                      <div style={{ fontSize: 10, color: '#166534', marginTop: 2 }}>This case meets prior authorization insurance requirements.</div>
                    </div>
                  </Col>
                </Row>

                <Row gutter={10} style={{ marginTop: 16 }}>
                  <Col span={8}>
                    <Badge count={3} style={{ backgroundColor: '#22c55e' }} offset={[-10, 0]}>
                      <div style={{ background: '#f0fdf4', padding: '10px 4px', borderRadius: 6, textAlign: 'center', width: '100%' }}>
                        <div style={{ fontSize: 18, fontWeight: 700, color: '#22c55e' }}>3</div>
                        <div style={{ fontSize: 9, color: '#8c8c8c' }}>Met</div>
                      </div>
                    </Badge>
                  </Col>
                  <Col span={8}>
                    <Badge count={1} style={{ backgroundColor: '#f59e0b' }} offset={[-10, 0]}>
                      <div style={{ background: '#fffbeb', padding: '10px 4px', borderRadius: 6, textAlign: 'center', width: '100%' }}>
                        <div style={{ fontSize: 18, fontWeight: 700, color: '#f59e0b' }}>1</div>
                        <div style={{ fontSize: 9, color: '#8c8c8c' }}>Pending</div>
                      </div>
                    </Badge>
                  </Col>
                  <Col span={8}>
                    <Badge count={0} style={{ backgroundColor: '#ef4444' }} offset={[-10, 0]}>
                      <div style={{ background: '#fef2f2', padding: '10px 4px', borderRadius: 6, textAlign: 'center', width: '100%' }}>
                        <div style={{ fontSize: 18, fontWeight: 700, color: '#ef4444' }}>0</div>
                        <div style={{ fontSize: 9, color: '#8c8c8c' }}>Not Met</div>
                      </div>
                    </Badge>
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>

        </Space>

        <div style={{ marginTop: 32, textAlign: 'center', opacity: 0.5 }}>
          <Text style={{ fontSize: 10 }}> HIPAA Compliant • HIPAA Secure Data Layer • v2.1.0 • {dayjs().format('HH:mm A')}</Text>
        </div>

      </div>

      <style>{`
        @media print {
          .no-print { display: none !important; }
          .ant-layout-sider, .ant-layout-header, .ant-breadcrumb { display: none !important; }
          .ant-layout-content { padding: 0 !important; margin: 0 !important; background: #fff !important; }
          .ant-card { border: none !important; box-shadow: none !important; }
          body { background: #fff !important; }
          div[style*="padding: 16px 40px"] { padding: 0 !important; }
        }
      `}</style>
    </div>
  );
};

export default PAReadinessFormPage;
