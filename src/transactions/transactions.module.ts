import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from 'src/prisma/prisma.module';
import { JwtAccessStrategy } from 'src/auth/strategies/jwt-access.strategy';
import { TransactionsService } from './transactions.service';
import { TransactionsController } from './transactions.controller';

@Module({
  imports: [PrismaModule, JwtModule.register({})],
  providers: [TransactionsService, JwtAccessStrategy],
  controllers: [TransactionsController],
  exports: [TransactionsService],
})
export class TransactionsModule {}
