// src/auth/strategies/jwt-access.strategy.ts
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtAccessStrategy extends PassportStrategy(
  Strategy,
  'jwt-access',
) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_ACCESS_SECRET || 'access-secret-key',
    });
  }

  // Passport automatically decodes the JWT signature. If valid, it passes the payload here.
  async validate(payload: any) {
    // This object is attached automatically to req.user (e.g., req.user.userId)
    return { userId: payload.sub, email: payload.email };
  }
}
