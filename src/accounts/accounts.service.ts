import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAccountsDto } from './dto/create-accounts.dto';
import { EditRemoveAccountsDto } from './dto/edit-remove-accounts.dto';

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

  async editRemoveAccounts(editRemoveAccountsDto: EditRemoveAccountsDto) {
    const results = await this.prisma.$transaction(
      editRemoveAccountsDto.accounts.map((operation) => {
        const { id, action, ...data } = operation;

        if (action === 'delete') {
          return this.prisma.account.delete({
            where: { id },
          });
        }

        return this.prisma.account.update({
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
    return this.prisma.account.findMany({
      select: { id: true, name: true, type: true },
    });
  }
}
