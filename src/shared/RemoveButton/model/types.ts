export interface IRemoveBtnProps {
  id: string;
  handleRemove: (id: string) => void;
  className?: string;
  disabled?: boolean;
}
