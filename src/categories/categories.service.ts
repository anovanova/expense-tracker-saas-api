import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCategoriesDto } from './dto/create-categories.dto';

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}

  async createCategories(id: string, createCategoriesDto: CreateCategoriesDto) {
    return this.prisma.user.update({
      where: {
        id: id,
      },
      data: {
        categories: {
          createMany: {
            data: createCategoriesDto.categories,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.category.findMany({
      select: { id: true, name: true, type: true },
    });
  }
}
