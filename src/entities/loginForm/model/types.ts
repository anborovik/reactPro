import { z } from 'zod';

export interface ILinkSchema {
  link: string;
}

export interface ILoginSchema {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  links: ILinkSchema[];
}

export const linkSchema = z.object({
  link: z.url('Incorrect url'),
});

export const loginSchema = z
  .object({
    username: z.string().nonempty('Username is required'),
    email: z.email('Incorrect email'),
    password: z.string().min(6, 'Pasword min lenght 6 symbols'),
    confirmPassword: z.string(),
    links: z.array(linkSchema).nonempty('Add at list one link'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords doesn't match",
    path: ['confirmPassword'],
  });
