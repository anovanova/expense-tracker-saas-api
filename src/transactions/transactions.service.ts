import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class TransactionsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const transactions = await this.prisma.transaction.findMany({
      select: {
        id: true,
        account_id: true,
        amount: true,
        category_id: true,
        createdAt: true,
      },
    });

    return transactions;
  }
}
