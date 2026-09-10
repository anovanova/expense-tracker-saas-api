import { Controller, Get, Patch, Param, UseGuards, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAccessGuard } from 'src/auth/guards/jwt-access.guard';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @UseGuards(JwtAccessGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.user(id);
  }

  @UseGuards(JwtAccessGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }
}
