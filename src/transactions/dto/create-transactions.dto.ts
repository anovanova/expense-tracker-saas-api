import {
  IsNotEmpty,
  IsString,
  IsDecimal,
  IsArray,
  Matches,
  ValidateNested,
} from 'class-validator';

import { Type } from 'class-transformer';

export class TransactionDto {
  @IsString()
  @IsNotEmpty()
  account_id!: string;

  @IsDecimal()
  @IsNotEmpty()
  @Matches(/^(?!0+(?:\.0+)?$)\d+(\.\d{1,2})?$/, {
    message: 'amount must be a positive number with up to 2 decimal places',
  })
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
