import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiBody, ApiTags } from '@nestjs/swagger';
import { RegisterDto } from '../dto/register.dto';
import { LoginDto } from '../dto/login.dto';

export const ApiAuthTag = () => ApiTags('Auth');

export class AuthSwagger {
  static register() {
    return applyDecorators(
      ApiAuthTag(),
      ApiOperation({
        summary: 'Register new user',
        description: 'Creates a new user account in the system',
      }),
      ApiBody({ type: RegisterDto }),
      ApiResponse({
        status: 201,
        description: 'User registered successfully',
        schema: {
          example: {
            accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
            refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
            user: {
              id: '123e4567-e89b-12d3-a456-426614174000',
              email: 'usuario@ejemplo.com',
              fullName: 'Juan Pérez',
              avatarUrl: null,
              rol: 'USER',
              emailVerified: false,
            },
          },
        },
      }),
      ApiResponse({
        status: 400,
        description: 'Invalid input data',
      }),
      ApiResponse({
        status: 409,
        description: 'Email already registered',
      }),
    );
  }

  static login() {
    return applyDecorators(
      ApiAuthTag(),
      ApiOperation({
        summary: 'Login',
        description: 'Authenticates a user and returns access tokens',
      }),
      ApiBody({ type: LoginDto }),
      ApiResponse({
        status: 200,
        description: 'Login successful',
        schema: {
          example: {
            accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
            refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
            user: {
              id: '123e4567-e89b-12d3-a456-426614174000',
              email: 'usuario@ejemplo.com',
              fullName: 'Juan Pérez',
              avatarUrl: null,
              emailVerified: true,
            },
          },
        },
      }),
      ApiResponse({
        status: 401,
        description: 'Invalid credentials',
      }),
    );
  }
}
