import { zodResolver } from '@hookform/resolvers/zod';
import React, { useCallback } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { loginSchema, type ILoginSchema } from '../model/types';
import { toast } from 'react-toastify';
import { Button, Form, Input } from 'antd';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { LinkFields } from 'entities/linkFields';
import cls from './LoginForm.module.css';

export const LoginForm: React.FC = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<ILoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      links: [{ link: '' }],
    },
  });

  const onSubmit = useCallback((data: ILoginSchema) => {
    console.log(data);
    toast.success('Data successfully sent to server!');
  }, []);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cls['login-form']}>
      <Form.Item
        label="Username"
        validateStatus={errors.username ? 'error' : ''}
        help={errors.username?.message}
      >
        <Controller
          name="username"
          control={control}
          render={({ field }) => (
            <Input
              disabled={isSubmitSuccessful}
              value={field.value}
              onChange={field.onChange}
              ref={field.ref}
              placeholder="input username"
            />
          )}
        />
      </Form.Item>

      <Form.Item
        label="Email"
        validateStatus={errors.email ? 'error' : ''}
        help={errors.email?.message}
      >
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <Input
              disabled={isSubmitSuccessful}
              value={field.value}
              onChange={field.onChange}
              ref={field.ref}
              placeholder="input email"
            />
          )}
        />
      </Form.Item>

      <Form.Item
        label="Password"
        validateStatus={errors.password ? 'error' : ''}
        help={errors.password?.message}
      >
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <Input.Password
              disabled={isSubmitSuccessful}
              placeholder="input password"
              iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
              value={field.value}
              onChange={field.onChange}
              ref={field.ref}
            />
          )}
        />
      </Form.Item>

      <Form.Item
        label="Confirm password"
        validateStatus={errors.confirmPassword ? 'error' : ''}
        help={errors.confirmPassword?.message}
      >
        <Controller
          name="confirmPassword"
          control={control}
          render={({ field }) => (
            <Input.Password
              disabled={isSubmitSuccessful}
              placeholder="confirm password"
              iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
              value={field.value}
              onChange={field.onChange}
              ref={field.ref}
            />
          )}
        />
      </Form.Item>

      <LinkFields control={control} errors={errors} isSubmitSuccessful={isSubmitSuccessful} />

      <Button type="primary" htmlType="submit" disabled={isSubmitSuccessful}>
        Submit
      </Button>
    </form>
  );
};
