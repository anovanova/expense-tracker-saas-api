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
        description: true,
        transaction_amount: true,
        transaction_date: true,
        category_id: true,
        created_at: true,
      },
    });

    return transactions;
  }
}
