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

type AccountType =
  | 'CASH'
  | 'BANK'
  | 'E_WALLET'
  | 'CREDIT_CARD'
  | 'INVESTMENT'
  | 'OTHER';

export class AccountDto {
  @IsUUID()
  id!: string;

  @IsIn(['update', 'delete'])
  action!: 'update' | 'delete';

  @ValidateIf((o: AccountDto) => o.action === 'update')
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ValidateIf((o: AccountDto) => o.action === 'update')
  @IsString()
  @IsNotEmpty()
  type!: AccountType;
}

export class EditRemoveAccountsDto {
  @IsArray()
  @ValidateNested()
  @Type(() => AccountDto)
  accounts!: AccountDto[];
}
