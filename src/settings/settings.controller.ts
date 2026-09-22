import { Controller, Get, Patch, Param, UseGuards, Body } from '@nestjs/common';
import { JwtAccessGuard } from 'src/auth/guards/jwt-access.guard';
import { SettingsService } from './settings.service';
import { UpdateUserSettingsDto } from './dto/update-user-settings.dto';

@Controller('settings')
export class SettingsController {
  constructor(private settingsService: SettingsService) {}

  @UseGuards(JwtAccessGuard)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateUserSettingsDto: UpdateUserSettingsDto,
  ) {
    return this.settingsService.update(id, updateUserSettingsDto);
  }
}
