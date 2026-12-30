import { createGatewayOrgTableStoreRegistry } from "@/src/features/ai-gateway/stores/createGatewayOrgTableStoreRegistry";

const PAGE_SIZE = 30;

/** Search, page, and row selection for an organization's MCP access policies table. */
export const getGatewayMcpAccessPoliciesTableStore =
  createGatewayOrgTableStoreRegistry(PAGE_SIZE);
