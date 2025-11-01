import axios from 'axios';
import { PagedResponse, Wagon, InventoryGroup, InventoryItem, WagonInventoryResponse, AuditEntry } from '../types';

const api = axios.create({
baseURL: '/api', // proxied by Vite to backend
headers: { 'Content-Type': 'application/json' }
});

// Wagons list (server pagination & search)
export async function fetchWagons(page: number, size: number, search?: string, sort?: string): Promise<PagedResponse<Wagon>> {
  const params: any = { page, size };
  if (search) params.search = search;
  if (sort) params.sort = sort;
  const resp = await api.get<PagedResponse<Wagon>>('/v1/wagon', { params });
  return resp.data;
}

// Groups by wagon
export async function fetchGroupsByWagon(wagonUuid: string): Promise<InventoryGroup[]> {
  const resp = await api.get<InventoryGroup[]>(`/v1/groups/vagon/${encodeURIComponent(wagonUuid)}`);
  return resp.data;
}

// Items by group
export async function fetchItemsByGroup(groupUuid: string): Promise<InventoryItem[]> {
  const resp = await api.get<InventoryItem[]>(`/v1/items/group/${encodeURIComponent(groupUuid)}`);
  return resp.data;
}

// Combined inventory for wagon
export async function fetchWagonInventory(uuid: string): Promise<WagonInventoryResponse> {
  const resp = await api.get<WagonInventoryResponse>(`/v1/wagon/${encodeURIComponent(uuid)}/inventory`);
  return resp.data;
}

// Audit queries
export async function fetchWagonAudit(wagonUuid: string, page = 0, size = 50, since?: string) {
  const params: any = { page, size };
  if (since) params.since = since;
  const resp = await api.get<PagedResponse<AuditEntry>>(`/v1/audit/wagon/${encodeURIComponent(wagonUuid)}`, { params });
  return resp.data;
}

export async function fetchItemAudit(itemUuid: string, page = 0, size = 50, since?: string) {
  const params: any = { page, size };
  if (since) params.since = since;
  const resp = await api.get<PagedResponse<AuditEntry>>(`/v1/audit/item/${encodeURIComponent(itemUuid)}`, { params });
  return resp.data;
}

export default api;