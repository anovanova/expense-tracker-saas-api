// auth.service.ts
import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { User, Prisma } from 'generated/prisma/client';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async user(
    userWhereUniqueInput: Prisma.UserWhereUniqueInput,
  ): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: userWhereUniqueInput,
    });
  }

  // 1. Register a new user
  async register(body: any) {
    const { email, password, name } = body;

    const existing = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existing) {
      throw new ConflictException('Email already in use');
    }
    const passwordHash = await bcrypt.hash(
      password,
      parseInt(this.configService.get<string>('SALT')!),
    );

    const user = await this.prisma.user.create({
      data: {
        email,
        password: passwordHash,
        role: 'USER',
        name,
        settings: { create: { two_factor_auth: false, currency: 'PHP' } },
      },
    });

    const tokens = this.generateTokens(user.id, user.email, user.role);

    await this.saveToken(user.id, (await tokens).refresh_token);

    return tokens;
  }

  // 2. Validate user for Login
  async login(body: any) {
    const { email, password } = body;

    const user = await this.prisma.user.findUnique({
      where: { email: email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const tokens = this.generateTokens(user.id, user.email, user.role);

    await this.saveToken(user.id, (await tokens).refresh_token);

    return tokens;
  }

  // 3. Refresh the Access Token using a valid Refresh Token
  async refreshTokens(userId: string, refreshToken: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || !user.refresh_token) {
      throw new UnauthorizedException('Access Denied');
    }

    // Verify the incoming refresh token against the hashed token in DB
    const tokenMatches = await bcrypt.compare(refreshToken, user.refresh_token);

    if (!tokenMatches) {
      throw new UnauthorizedException('Invalid Refresh Token');
    }

    const { access_token, refresh_token } = await this.generateTokens(
      user.id,
      user.email,
      user.role,
    );

    await this.saveToken(user.id, refresh_token);

    return { access_token, refresh_token };
  }

  // Helper: Generate pairs and save the hashed refresh token to Database
  private async generateTokens(userId: string, email: string, role: string) {
    const payload = { sub: userId, email, role };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
        expiresIn: '15m',
      }),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
        expiresIn: '7d',
      }),
    ]);

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
    };
  }

  private async saveToken(userId: string, refreshToken: string) {
    // Hash the refresh token before saving it to the database
    const hashedRefreshToken = await bcrypt.hash(
      refreshToken,
      parseInt(this.configService.get<string>('SALT')!),
    );

    return this.prisma.user.update({
      where: { id: userId },
      data: { refresh_token: hashedRefreshToken },
    });
  }
}
