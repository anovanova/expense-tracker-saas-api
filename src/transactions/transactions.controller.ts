import { Controller, Get, UseGuards } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { JwtAccessGuard } from 'src/auth/guards/jwt-access.guard';

@Controller('transactions')
export class TransactionsController {
  constructor(private transactionsService: TransactionsService) {}

  @UseGuards(JwtAccessGuard)
  @Get()
  findAll() {
    return this.transactionsService.findAll();
  }
}
