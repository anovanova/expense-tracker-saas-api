import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCategoriesDto } from './dto/create-categories.dto';
import { EditRemoveCategoriesDto } from './dto/edit-remove-categories.dto';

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

  async editRemoveCategories(editRemoveCategoriesDto: EditRemoveCategoriesDto) {
    const results = await this.prisma.$transaction(
      editRemoveCategoriesDto.categories.map((operation) => {
        const { id, action, ...data } = operation;

        if (action === 'delete') {
          return this.prisma.category.delete({
            where: { id },
          });
        }

        return this.prisma.category.update({
          where: { id },
          data,
        });
      }),
    );

    return {
      message: 'Bulk operation completed successfully',
      affected: results.length,
    };
  }

  async findAll() {
    return this.prisma.category.findMany({
      select: { id: true, name: true, type: true },
    });
  }
}
