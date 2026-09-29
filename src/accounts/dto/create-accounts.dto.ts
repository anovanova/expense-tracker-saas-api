import { IsNotEmpty, IsString, IsArray, ValidateNested } from 'class-validator';

import { Type } from 'class-transformer';

type AccountType =
  | 'CASH'
  | 'BANK'
  | 'E_WALLET'
  | 'CREDIT_CARD'
  | 'INVESTMENT'
  | 'OTHER';

export class AccountDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  type!: AccountType;
}

export class CreateAccountsDto {
  @IsArray()
  @ValidateNested()
  @Type(() => AccountDto)
  accounts!: AccountDto[];
}
