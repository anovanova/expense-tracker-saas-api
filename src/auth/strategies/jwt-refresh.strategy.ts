// src/auth/strategies/jwt-refresh.strategy.ts
import { Injectable, ForbiddenException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';
import { PrismaService } from 'src/prisma/prisma.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh',
) {
  constructor(
    private prisma: PrismaService,
    configService: ConfigService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey:
        configService.get<string>('JWT_REFRESH_SECRET') || 'refresh-secret-key',
      passReqToCallback: true, // Crucial: Allows us to inspect the raw token string
    });
  }

  async validate(req: Request, payload: any) {
    // 1. Extract the raw string token from authorization headers
    const refreshToken = req.get('Authorization')!.replace('Bearer', '').trim();

    // 2. Stateful Check: Query the database to ensure the token exists and isn't revoked
    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
    });

    if (!user?.refresh_token) {
      throw new ForbiddenException(
        'Access Denied: Token is invalid or has been revoked',
      );
    }

    // 3. Return payload metadata + raw token so the controller can handle rotation
    return {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
      refreshToken,
    };
  }
}
