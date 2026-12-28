import { Button, Form, Input } from 'antd';
import React from 'react';
import { Controller, useFieldArray } from 'react-hook-form';
import { RemoveButton } from 'shared/RemoveButton';
import cls from './LinkFields.module.css';
import type { LinkFieldsProps } from '../model/types';

export const LinkFields: React.FC<LinkFieldsProps> = ({ control, errors, isSubmitSuccessful }) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'links',
  });

  return (
    <div className={cls['fields-array']}>
      {fields.map((field, index) => {
        return (
          <Form.Item
            key={field.id}
            label="Link"
            validateStatus={errors?.links?.[index]?.link ? 'error' : ''}
            help={errors?.links?.[index]?.link?.message}
          >
            <Controller
              name={`links.${index}.link`}
              control={control}
              render={({ field }) => (
                <div className={cls['link-field']}>
                  <Input
                    disabled={isSubmitSuccessful}
                    value={field.value}
                    onChange={field.onChange}
                    ref={field.ref}
                    placeholder="input link"
                  />
                  <RemoveButton
                    disabled={isSubmitSuccessful || fields.length === 1}
                    id={index as unknown as string}
                    handleRemove={remove as unknown as (id: string) => void}
                  />
                </div>
              )}
            />
          </Form.Item>
        );
      })}
      <Button onClick={append} className={cls['add-btn']} disabled={isSubmitSuccessful}>
        Add link
      </Button>
    </div>
  );
};
