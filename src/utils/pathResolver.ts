export function resolvePathConfig() {
  const flowType = sessionStorage.getItem('site_flow_type') || '4digit';
  const entryCode = sessionStorage.getItem('site_entry_code') || '';
  return { flowType, entryCode };
}
