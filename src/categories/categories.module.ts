import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from 'src/prisma/prisma.module';
import { JwtAccessStrategy } from 'src/auth/strategies/jwt-access.strategy';
import { CategoriesService } from './categories.service';
import { CategoriesController } from './categories.controller';

@Module({
  imports: [PrismaModule, JwtModule.register({})],
  providers: [CategoriesService, JwtAccessStrategy],
  controllers: [CategoriesController],
  exports: [CategoriesService],
})
export class CategoriesModule {}
