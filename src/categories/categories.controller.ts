import { Controller, Get, UseGuards } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { JwtAccessGuard } from 'src/auth/guards/jwt-access.guard';

@Controller('categories')
export class CategoriesController {
  constructor(private categoriesService: CategoriesService) {}

  @UseGuards(JwtAccessGuard)
  @Get()
  findall() {
    return this.categoriesService.findAll();
  }
}
