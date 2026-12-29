// auth.controller.ts
import { Controller, Post, Body, UseGuards, Req, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtRefreshGuard } from './guards/jwt-refresh.guard';
import { JwtAccessGuard } from './guards/jwt-access.guard';

import type { Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() body: any) {
    return this.authService.register(body);
  }

  @Post('login')
  async login(@Body() body: any) {
    return this.authService.login(body);
  }

  @Post('refresh')
  @UseGuards(JwtRefreshGuard)
  async refresh(@Body() body: any, @Res({ passthrough: true }) res: Response) {
    // Expects { userId: "...", refresh_token: "..." } in the body
    // (Or read it from an HttpOnly cookie if you go that route)
    const { access_token, refresh_token } =
      await this.authService.refreshTokens(body.userId, body.refresh_token);

    res.cookie('refresh_token', refresh_token, {
      httpOnly: true, // Prevents JavaScript access (mitigates XSS)
      secure: process.env.NODE_ENV === 'production', // HTTPS only in production
      sameSite: 'strict', // Mitigates CSRF ('lax' if cross-subdomain)
      path: '/auth/refresh', // Restrict cookie transmission to the refresh endpoint
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
    });

    res.cookie('access_token', access_token, {
      httpOnly: true, // Prevents JavaScript access (mitigates XSS)
      secure: process.env.NODE_ENV === 'production', // HTTPS only in production
      sameSite: 'strict', // Mitigates CSRF ('lax' if cross-subdomain)
      path: '/',
      maxAge: 15 * 60,
    });

    return {
      access_token,
      refresh_token,
    };
  }

  // Example of a protected logout endpoint to clear the token from the DB
  @UseGuards(JwtAccessGuard)
  @Post('logout')
  logout(@Req() req: any) {
    // Clear token logic here (set refresh_token to null in Supabase)
    return { message: 'Logged out successfully' };
  }
}
