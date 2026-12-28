import { Controller, Get, Post, UseGuards, Body, Param } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { JwtAccessGuard } from 'src/auth/guards/jwt-access.guard';
import { CreateTransactionsDto } from './dto/create-transactions.dto';
import { EditRemoveTransactionsDto } from './dto/edit-remove-transactions.dto';
import { Roles } from 'src/auth/decorators/role.decorator';
import { Role } from 'src/auth/enums/role.enum';
import { RolesGuard } from 'src/auth/guards/roles.guard';

@Controller('transactions')
export class TransactionsController {
  constructor(private transactionsService: TransactionsService) {}

  @UseGuards(JwtAccessGuard)
  @Get()
  findAll() {
    return this.transactionsService.findAll();
  }

  @UseGuards(JwtAccessGuard)
  @Get(':id')
  findById(@Param('id') id: string) {
    return this.transactionsService.findById(id);
  }

  @Roles(Role.USER)
  @UseGuards(JwtAccessGuard, RolesGuard)
  @Post('create-many/:id')
  async createMany(
    @Param('id') id: string,
    @Body() transactionsDto: CreateTransactionsDto,
  ) {
    return this.transactionsService.createTransactions(transactionsDto, id);
  }

  @Roles(Role.USER)
  @UseGuards(JwtAccessGuard, RolesGuard)
  @Post('edit-remove-many')
  editRemoveMany(@Body() editRemoveTransactionsDto: EditRemoveTransactionsDto) {
    return this.transactionsService.editRemoveTransactions(
      editRemoveTransactionsDto,
    );
  }
}
