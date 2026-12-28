import { Controller, Get, Post, UseGuards, Param, Body } from '@nestjs/common';
import { Roles } from 'src/auth/decorators/role.decorator';
import { Role } from 'src/auth/enums/role.enum';
import { CategoriesService } from './categories.service';
import { JwtAccessGuard } from 'src/auth/guards/jwt-access.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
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

  @Roles(Role.USER)
  @UseGuards(JwtAccessGuard, RolesGuard)
  @Post('create-many/:id')
  createMany(
    @Param('id') id: string,
    @Body() createCategoriesDto: CreateCategoriesDto,
  ) {
    return this.categoriesService.createCategories(id, createCategoriesDto);
  }

  @Roles(Role.USER)
  @UseGuards(JwtAccessGuard)
  @Post('edit-remove-many')
  editRemoveMany(@Body() editRemoveCategoriesDto: EditRemoveCategoriesDto) {
    return this.categoriesService.editRemoveCategories(editRemoveCategoriesDto);
  }
}
