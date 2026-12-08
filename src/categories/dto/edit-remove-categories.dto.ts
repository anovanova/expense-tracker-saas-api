import {
  IsNotEmpty,
  IsString,
  IsIn,
  IsArray,
  ValidateNested,
  ValidateIf,
  IsUUID,
} from 'class-validator';

import { Type } from 'class-transformer';

type CategoryType = 'INCOME' | 'EXPENSE';

export class CategorytDto {
  @IsUUID()
  id!: string;

  @IsIn(['update', 'delete'])
  action!: 'update' | 'delete';

  @ValidateIf((o: CategorytDto) => o.action === 'update')
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ValidateIf((o: CategorytDto) => o.action === 'update')
  @IsString()
  @IsNotEmpty()
  type!: CategoryType;
}

export class EditRemoveCategoriesDto {
  @IsArray()
  @ValidateNested()
  @Type(() => CategorytDto)
  categories!: CategorytDto[];
}
