import {
  IsNotEmpty,
  IsString,
  IsIn,
  IsArray,
  IsDecimal,
  Matches,
  ValidateNested,
  ValidateIf,
  IsUUID,
} from 'class-validator';

import { Type } from 'class-transformer';

export class TransactiontDto {
  @IsUUID()
  id!: string;

  @IsIn(['update', 'delete'])
  action!: 'update' | 'delete';

  @ValidateIf((o: TransactiontDto) => o.action === 'update')
  @IsDecimal()
  @IsNotEmpty()
  @Matches(/^(?!0+(?:\.0+)?$)\d+(\.\d{1,2})?$/, {
    message: 'amount must be a positive number with up to 2 decimal places',
  })
  amount!: string;

  @ValidateIf((o: TransactiontDto) => o.action === 'update')
  @IsString()
  @IsNotEmpty()
  category_id?: string;
}

export class EditRemoveTransactionsDto {
  @IsArray()
  @ValidateNested()
  @Type(() => TransactiontDto)
  transactions!: TransactiontDto[];
}
