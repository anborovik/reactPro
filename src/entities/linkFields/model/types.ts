import type { ILoginSchema } from 'entities/loginForm';
import type { FieldErrors } from 'react-hook-form';

export interface LinkFieldsProps {
  control: any;
  errors: FieldErrors<ILoginSchema>;
  isSubmitSuccessful: boolean;
}
