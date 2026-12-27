import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTransactionsDto } from './dto/create-transactions.dto';

import { EditRemoveTransactionsDto } from './dto/edit-remove-transactions.dto';
@Injectable()
export class TransactionsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const transactions = await this.prisma.transaction.findMany({
      select: {
        id: true,
        user_id: true,
        amount: true,
        category: {
          select: {
            name: true,
            type: true,
          },
        },
        account: {
          select: {
            name: true,
            type: true,
          },
        },
        createdAt: true,
        updatedAt: true,
      },
    });

    return transactions;
  }

  async findById(id: string) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id },
      select: {
        id: true,
        user_id: true,
        account_id: true,
        category_id: true,
        amount: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!transaction) {
      throw new NotFoundException(`Transaction with id ${id} not found`);
    }

    return transaction;
  }

  async createTransactions(
    createTransactionsDto: CreateTransactionsDto,
    userId: string,
  ) {
    return this.prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        transactions: {
          createMany: {
            data: createTransactionsDto.transactions,
          },
        },
      },
    });
  }

  async editRemoveTransactions(
    editRemoveTransactionsDto: EditRemoveTransactionsDto,
  ) {
    const results = await this.prisma.$transaction(
      editRemoveTransactionsDto.transactions.map((operation) => {
        const { id, action, ...data } = operation;

        if (action === 'delete') {
          return this.prisma.transaction.delete({
            where: { id },
          });
        }

        return this.prisma.transaction.update({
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
}
