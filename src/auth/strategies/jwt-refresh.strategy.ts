// src/auth/strategies/jwt-refresh.strategy.ts
import { Injectable, ForbiddenException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh',
) {
  constructor(private prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_REFRESH_SECRET || 'refresh-secret-key',
      passReqToCallback: true, // Crucial: Allows us to inspect the raw token string
    });
  }

  async validate(req: Request, payload: any) {
    // 1. Extract the raw string token from authorization headers
    const refreshToken = req.get('Authorization').replace('Bearer', '').trim();

    // 2. Stateful Check: Query the database to ensure the token exists and isn't revoked
    const tokenInDb = await this.prisma.refreshToken.findUnique({
      where: { token: refreshToken },
    });

    if (!tokenInDb || tokenInDb.isRevoked) {
      throw new ForbiddenException(
        'Access Denied: Token is invalid or has been revoked',
      );
    }

    // 3. Return payload metadata + raw token so the controller can handle rotation
    return {
      userId: payload.sub,
      email: payload.email,
      refreshToken,
    };
  }
}
