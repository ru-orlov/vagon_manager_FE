export interface Wagon {
    uuid: string;
number?: string;
type?: string;
updatedAt?: string;
// add other fields as needed
}

export interface InventoryGroup {
uuid: string;
wagonUuid: string;
name?: string;
}

export interface InventoryItem {
uuid: string;
groupUuid: string;
wagonUuid: string;
name?: string;
quantity?: number;
photos?: any;
}

export interface GroupWithItems {
group: InventoryGroup;
items: InventoryItem[];
}

export interface WagonInventoryResponse {
wagon: Wagon;
groups: GroupWithItems[];
}

export interface PagedResponse<T> {
content: T[];
pageable: {
page: number;
size: number;
};
totalElements: number;
}

export interface AuditEntry {
id: number;
entity: string;
entityUuid: string;
action: string;
changedBy?: string;
changedAt?: string;
changes?: Record<string, any>;
}