import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService) {}

  async update(id: any, body: any) {
    const settings = await this.prisma.settings.update({
      where: { user_id: id },
      data: {
        two_factor_auth: body.two_factor_auth,
        currency: body.currency,
      },
    });

    return settings;
  }
}
