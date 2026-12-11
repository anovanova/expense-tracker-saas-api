import {
  IsNotEmpty,
  IsString,
  IsDecimal,
  IsArray,
  ValidateNested,
} from 'class-validator';

import { Type } from 'class-transformer';

export class TransactionDto {
  @IsString()
  @IsNotEmpty()
  account_id!: string;

  @IsDecimal()
  @IsNotEmpty()
  amount!: string;

  @IsString()
  @IsNotEmpty()
  category_id?: string;
}

export class CreateTransactionsDto {
  @IsArray()
  @ValidateNested()
  @Type(() => TransactionDto)
  transactions!: TransactionDto[];
}
