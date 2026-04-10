/**
 * App — Router configuration for the Hub AI layer.
 */
import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Spin } from 'antd';
import AppShellLayout from '@/layouts/AppShellLayout';
import ModuleDetailStubPage from '@/pages/apps/ModuleDetailStubPage';

const Loading: React.FC = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
    <Spin size="large" />
  </div>
);

// Global pages
const DashboardPage = lazy(() => import('@/pages/home/DashboardPage'));
const ServiceRegistryPage = lazy(() => import('@/pages/services/ServiceRegistryPage'));
const ServiceDetailPage = lazy(() => import('@/pages/services/ServiceDetailPage'));

// Rule Engine pages
const RuleSetsPage = lazy(() => import('@/pages/rules/RuleSetsPage'));
const RuleTestingPage = lazy(() => import('@/pages/rules/RuleTestingPage'));
const RuleSetDetailPage = lazy(() => import('@/pages/rules/RuleSetDetailPage'));
const ProgrammeOverridesPage = lazy(() => import('@/pages/rules/ProgrammeOverridesPage'));
const RuleDefinitionPage = lazy(() => import('@/pages/rules/RuleDefinitionPage'));

// Module detail pages — Phase 9
const HCPConnectPAReadinessPage = lazy(
  () => import('@/pages/apps/hcp-connect/HCPConnectPAReadinessPage'),
);
const PAReadinessFormPage = lazy(
  () => import('@/pages/apps/hcp-connect/PAReadinessFormPage'),
);
const PAReadinessPrintPage = lazy(
  () => import('@/pages/apps/hcp-connect/PAReadinessPrintPage'),
);

// Module detail pages — Phase 10
const HCPConnectCompliancePage = lazy(
  () => import('@/pages/apps/hcp-connect/HCPConnectCompliancePage'),
);
const FieldEscalationAlertsPage = lazy(
  () => import('@/pages/apps/field/FieldEscalationAlertsPage'),
);
const AffordFoundationMatchingPage = lazy(
  () => import('@/pages/apps/afford/AffordFoundationMatchingPage'),
);
const AffordFundDepletionPage = lazy(
  () => import('@/pages/apps/afford/AffordFundDepletionPage'),
);
const EngageGapTriggerPage = lazy(
  () => import('@/pages/apps/engage/EngageGapTriggerPage'),
);
const EngageAutoEscalationPage = lazy(
  () => import('@/pages/apps/engage/EngageAutoEscalationPage'),
);

// Domain App pages
const CoreOverviewPage = lazy(() => import('@/pages/apps/core/CoreOverviewPage'));
const CoreCatalogPage = lazy(() => import('@/pages/apps/core/CoreCatalogPage'));
const HCPConnectOverviewPage = lazy(
  () => import('@/pages/apps/hcp-connect/HCPConnectOverviewPage'),
);
const HCPConnectCatalogPage = lazy(
  () => import('@/pages/apps/hcp-connect/HCPConnectCatalogPage'),
);
const PatientConnectOverviewPage = lazy(
  () => import('@/pages/apps/patient-connect/PatientConnectOverviewPage'),
);
const PatientConnectCatalogPage = lazy(
  () => import('@/pages/apps/patient-connect/PatientConnectCatalogPage'),
);
const InsightOverviewPage = lazy(() => import('@/pages/apps/insight/InsightOverviewPage'));
const InsightCatalogPage = lazy(() => import('@/pages/apps/insight/InsightCatalogPage'));
const FieldOverviewPage = lazy(() => import('@/pages/apps/field/FieldOverviewPage'));
const FieldCatalogPage = lazy(() => import('@/pages/apps/field/FieldCatalogPage'));
const AccessOverviewPage = lazy(() => import('@/pages/apps/access/AccessOverviewPage'));
const AccessCatalogPage = lazy(() => import('@/pages/apps/access/AccessCatalogPage'));
const AffordOverviewPage = lazy(() => import('@/pages/apps/afford/AffordOverviewPage'));
const AffordCatalogPage = lazy(() => import('@/pages/apps/afford/AffordCatalogPage'));
const OutcomesOverviewPage = lazy(() => import('@/pages/apps/outcomes/OutcomesOverviewPage'));
const OutcomesCatalogPage = lazy(() => import('@/pages/apps/outcomes/OutcomesCatalogPage'));
const FinanceOverviewPage = lazy(() => import('@/pages/apps/finance/FinanceOverviewPage'));
const FinanceCatalogPage = lazy(() => import('@/pages/apps/finance/FinanceCatalogPage'));
const EngageOverviewPage = lazy(() => import('@/pages/apps/engage/EngageOverviewPage'));
const EngageCatalogPage = lazy(() => import('@/pages/apps/engage/EngageCatalogPage'));
const ChannelOverviewPage = lazy(() => import('@/pages/apps/channel/ChannelOverviewPage'));
const ChannelCatalogPage = lazy(() => import('@/pages/apps/channel/ChannelCatalogPage'));

// Operations pages
const QueuesPage = lazy(() => import('@/pages/queues/QueuesPage'));
const MonitoringPage = lazy(() => import('@/pages/monitoring/MonitoringPage'));
const ContextDashboardPage = lazy(() => import('@/pages/monitoring/ContextDashboardPage'));
const LineagePage = lazy(() => import('@/pages/lineage/LineagePage'));
const ExecutionDetailPage = lazy(() => import('@/pages/lineage/ExecutionDetailPage'));
const AnalyticsPage = lazy(() => import('@/pages/analytics/AnalyticsPage'));
const ModelsPage = lazy(() => import('@/pages/models/ModelsPage'));
const PromptsPage = lazy(() => import('@/pages/prompts/PromptsPage'));
const AuditPage = lazy(() => import('@/pages/audit/AuditPage'));

const App: React.FC = () => (
  <BrowserRouter basename="/">
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<AppShellLayout />}>
          {/* Global */}
          <Route index element={<DashboardPage />} />
          <Route path="services" element={<ServiceRegistryPage />} />
          <Route path="services/:serviceId" element={<ServiceDetailPage />} />

          {/* Rule Engine */}
          <Route path="rules" element={<RuleSetsPage />} />
          <Route path="rules/test" element={<RuleTestingPage />} />
          <Route path="rules/:rulesetId" element={<RuleSetDetailPage />} />
          <Route path="rules/:rulesetId/overrides" element={<ProgrammeOverridesPage />} />
          <Route path="rules/:rulesetId/:ruleId" element={<RuleDefinitionPage />} />

          {/* Domain Apps */}
          <Route path="apps/core" element={<CoreOverviewPage />} />
          <Route path="apps/core/catalog" element={<CoreCatalogPage />} />
          <Route path="apps/hcp-connect" element={<HCPConnectOverviewPage />} />
          <Route path="apps/hcp-connect/catalog" element={<HCPConnectCatalogPage />} />
          <Route path="apps/hcp-connect/pa-readiness" element={<HCPConnectPAReadinessPage />} />
          <Route path="apps/hcp-connect/pa-readiness/patient/:patientId" element={<PAReadinessFormPage />} />
          <Route path="apps/hcp-connect/compliance-checks" element={<HCPConnectCompliancePage />} />
          <Route path="apps/hcp-connect/:moduleSlug" element={<ModuleDetailStubPage />} />
          <Route path="apps/patient-connect" element={<PatientConnectOverviewPage />} />
          <Route path="apps/patient-connect/catalog" element={<PatientConnectCatalogPage />} />
          <Route path="apps/insight" element={<InsightOverviewPage />} />
          <Route path="apps/insight/catalog" element={<InsightCatalogPage />} />
          <Route path="apps/field" element={<FieldOverviewPage />} />
          <Route path="apps/field/catalog" element={<FieldCatalogPage />} />
          <Route path="apps/field/escalation-alerts" element={<FieldEscalationAlertsPage />} />
          <Route path="apps/field/:moduleSlug" element={<ModuleDetailStubPage />} />
          <Route path="apps/access" element={<AccessOverviewPage />} />
          <Route path="apps/access/catalog" element={<AccessCatalogPage />} />
          <Route path="apps/afford" element={<AffordOverviewPage />} />
          <Route path="apps/afford/catalog" element={<AffordCatalogPage />} />
          <Route path="apps/afford/foundation-matching" element={<AffordFoundationMatchingPage />} />
          <Route path="apps/afford/fund-depletion" element={<AffordFundDepletionPage />} />
          <Route path="apps/afford/:moduleSlug" element={<ModuleDetailStubPage />} />
          <Route path="apps/outcomes" element={<OutcomesOverviewPage />} />
          <Route path="apps/outcomes/catalog" element={<OutcomesCatalogPage />} />
          <Route path="apps/finance" element={<FinanceOverviewPage />} />
          <Route path="apps/finance/catalog" element={<FinanceCatalogPage />} />
          <Route path="apps/engage" element={<EngageOverviewPage />} />
          <Route path="apps/engage/catalog" element={<EngageCatalogPage />} />
          <Route path="apps/engage/gap-trigger" element={<EngageGapTriggerPage />} />
          <Route path="apps/engage/auto-escalation" element={<EngageAutoEscalationPage />} />
          <Route path="apps/engage/:moduleSlug" element={<ModuleDetailStubPage />} />
          {/* Generic catch-all for module detail routes not explicitly listed above */}
          <Route path="apps/:appSlug/:moduleSlug" element={<ModuleDetailStubPage />} />
          <Route path="apps/channel" element={<ChannelOverviewPage />} />
          <Route path="apps/channel/catalog" element={<ChannelCatalogPage />} />

          {/* Operations */}
          <Route path="queues" element={<QueuesPage />} />
          <Route path="monitoring" element={<MonitoringPage />} />
          <Route path="monitoring/context" element={<ContextDashboardPage />} />
          <Route path="lineage" element={<LineagePage />} />
          <Route path="lineage/:executionId" element={<ExecutionDetailPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="models" element={<ModelsPage />} />
          <Route path="prompts" element={<PromptsPage />} />
          <Route path="audit" element={<AuditPage />} />
        </Route>
        {/* Full-screen / Layout-free routes */}
        <Route path="apps/hcp-connect/pa-readiness/patient/:patientId/print" element={<PAReadinessPrintPage />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;
