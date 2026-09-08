import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAccessGuard } from 'src/auth/guards/jwt-access.guard';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @UseGuards(JwtAccessGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.user(id);
  }
}
