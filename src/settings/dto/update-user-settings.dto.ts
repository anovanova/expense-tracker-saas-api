import { IsNotEmpty, IsString, IsBoolean } from 'class-validator';

export class UpdateUserSettingsDto {
  @IsBoolean()
  @IsNotEmpty()
  two_factor_auth!: boolean;

  @IsString()
  @IsNotEmpty()
  currency!: string;
}
