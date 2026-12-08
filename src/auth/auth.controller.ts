import { Controller, Post, Body, HttpCode, UseGuards, Request, BadRequestException } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LocalGuard } from './local.guard.js';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @HttpCode(200)
  @UseGuards(LocalGuard)
  login(@Request() req: any) {
    return this.authService.login(req.user);
  }

  @Post('register')
  @HttpCode(201)
  register(@Body() body: { email: string; password: string; name?: string; company?: string; role?: string }) {
    if (!body.email || !body.password) {
      throw new BadRequestException('Email and password are required');
    }
    return this.authService.register(body.email, body.password, body.name, body.company, body.role);
  }
}