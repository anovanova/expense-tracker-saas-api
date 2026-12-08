import { IsNotEmpty, IsString, IsArray, ValidateNested } from 'class-validator';

import { Type } from 'class-transformer';

type CategoryType = 'INCOME' | 'EXPENSE';

export class CategoryDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  type!: CategoryType;
}

export class CreateCategoriesDto {
  @IsArray()
  @ValidateNested()
  @Type(() => CategoryDto)
  categories!: CategoryDto[];
}
