export interface FilterOption {
  id: string;
  label: string;
}

export interface FilterGroup {
  id: string;
  title: string;
  options: FilterOption[];
  multiSelect?: boolean;
}

export interface FilterValues {
  [groupId: string]: string[];
}

export interface SortOption {
  id: string;
  label: string;
}

export interface PriceRange {
  min: number;
  max: number;
}
