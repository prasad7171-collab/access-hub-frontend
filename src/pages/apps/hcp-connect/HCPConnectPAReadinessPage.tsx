/**
 * HCPConnectPAReadinessPage — Redirect wrapper.
 * The PA Readiness flow now starts at PAReadinessPatientListPage.
 * This component is kept as a named export for backward-compat with App.tsx routing,
 * but it simply re-exports the new patient list page.
 */
export { default } from './PAReadinessPatientListPage';
