import { Controller, Get, Post, UseGuards, Param, Body } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { JwtAccessGuard } from 'src/auth/guards/jwt-access.guard';
import { CreateCategoriesDto } from './dto/create-categories.dto';
import { EditRemoveCategoriesDto } from './dto/edit-remove-categories.dto';

@Controller('categories')
export class CategoriesController {
  constructor(private categoriesService: CategoriesService) {}

  @UseGuards(JwtAccessGuard)
  @Get()
  findall() {
    return this.categoriesService.findAll();
  }

  @UseGuards(JwtAccessGuard)
  @Post('create-many/:id')
  createMany(
    @Param('id') id: string,
    @Body() createCategoriesDto: CreateCategoriesDto,
  ) {
    return this.categoriesService.createCategories(id, createCategoriesDto);
  }

  @UseGuards(JwtAccessGuard)
  @Post('edit-remove-many')
  editRemoveMany(@Body() editRemoveCategoriesDto: EditRemoveCategoriesDto) {
    return this.categoriesService.editRemoveCategories(editRemoveCategoriesDto);
  }
}
