export interface IFilterBtnProps {
  filter: string;
  disabled?: boolean;
  selected: boolean;
  setFilter: (filter: string) => void;
}
