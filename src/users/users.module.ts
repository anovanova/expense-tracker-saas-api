import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from 'src/prisma/prisma.module';
import { JwtAccessStrategy } from 'src/auth/strategies/jwt-access.strategy';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  imports: [PrismaModule, JwtModule.register({})],
  providers: [UsersService, JwtAccessStrategy],
  controllers: [UsersController],
  exports: [UsersService],
})
export class UsersModule {}
