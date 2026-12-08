import { Injectable, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';

@Injectable()
export class LocalGuard extends AuthGuard('local') {
  handleRequest(err: any, user: any, info: any, context: ExecutionContext): any {
    if (err || !user) {
      throw err || new UnauthorizedException('Invalid credentials');
    }
    const request: Request & { user: any } = context.switchToHttp().getRequest();
    request.user = user;
    return user;
  }
}