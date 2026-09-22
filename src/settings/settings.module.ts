import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from 'src/prisma/prisma.module';
import { JwtAccessStrategy } from 'src/auth/strategies/jwt-access.strategy';
import { SettingsService } from './settings.service';
import { SettingsController } from './settings.controller';

@Module({
  imports: [PrismaModule, JwtModule.register({})],
  providers: [SettingsService, JwtAccessStrategy],
  controllers: [SettingsController],
  exports: [SettingsService],
})
export class SettingsModule {}
