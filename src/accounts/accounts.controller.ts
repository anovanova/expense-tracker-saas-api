import { Controller, Post, Get, Param, UseGuards, Body } from '@nestjs/common';
import { JwtAccessGuard } from 'src/auth/guards/jwt-access.guard';
import { AccountsService } from './accounts.service';
import { CreateAccountsDto } from './dto/create-accounts.dto';
import { EditRemoveAccountsDto } from './dto/edit-remove-accounts.dto';

@Controller('accounts')
export class AccountsController {
  constructor(private accountsService: AccountsService) {}

  @UseGuards(JwtAccessGuard)
  @Get()
  findall() {
    return this.accountsService.findAll();
  }

  @UseGuards(JwtAccessGuard)
  @Post('create-many/:id')
  createMany(
    @Param('id') id: string,
    @Body() createAccountsDto: CreateAccountsDto,
  ) {
    return this.accountsService.createAccounts(id, createAccountsDto);
  }

  @UseGuards(JwtAccessGuard)
  @Post('edit-remove-many')
  editRemoveMany(@Body() editRemoveAccountsDto: EditRemoveAccountsDto) {
    return this.accountsService.editRemoveAccounts(editRemoveAccountsDto);
  }
}
