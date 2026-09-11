import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async user(id: any) {
    const user = await this.prisma.user.findUnique({
      where: { id: id },
      select: {
        id: true,
        name: true,
        avatar_url: true,
        email: true,
      },
    });

    if (!user) {
      throw new NotFoundException('Invalid User');
    }

    return user;
  }

  async update(id: any, body: any) {
    const user = await this.prisma.user.update({
      where: { id: id },
      data: {
        name: body.name,
      },
      omit: {
        refresh_token: true,
        password: true,
      },
    });

    return user;
  }
}
