export interface IFilterBtnProps {
  name: string;
  disabled?: boolean;
  selected: boolean;
  setFilter: (filter: string) => void;
}
