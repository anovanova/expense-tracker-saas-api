import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAccountsDto } from './dto/create-accounts.dto';

@Injectable()
export class AccountsService {
  constructor(private prisma: PrismaService) {}

  async createAccounts(id: string, createAccountsDto: CreateAccountsDto) {
    return this.prisma.user.update({
      where: {
        id: id,
      },
      data: {
        accounts: {
          createMany: {
            data: createAccountsDto.accounts,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.account.findMany({
      select: { id: true, name: true, type: true },
    });
  }
}
