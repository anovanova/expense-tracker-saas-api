import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from 'src/prisma/prisma.module';
import { JwtAccessStrategy } from 'src/auth/strategies/jwt-access.strategy';
import { AccountsService } from './accounts.service';
import { AccountsController } from './accounts.controller';

@Module({
  imports: [PrismaModule, JwtModule.register({})],
  providers: [AccountsService, JwtAccessStrategy],
  controllers: [AccountsController],
  exports: [AccountsService],
})
export class AccountsModule {}
