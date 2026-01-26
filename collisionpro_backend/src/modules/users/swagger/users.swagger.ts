import { applyDecorators } from '@nestjs/common';
import {
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiTags,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UpdateAvatarDto } from '../dto/update-avatar.dto';

export const ApiUsersTag = () => ApiTags('Users');

export class UsersSwagger {
  static create() {
    return applyDecorators(
      ApiUsersTag(),
      ApiBearerAuth(),
      ApiOperation({
        summary: 'Create new user (Admin)',
        description:
          'Creates a new user in the system with assigned role and branch. Only administrators can create users. The user is created in both Supabase Auth and the users table with the specified role.',
      }),
      ApiBody({
        type: CreateUserDto,
        description:
          'Includes email, password, full name, and optionally: role (ADMIN, ASESOR, CLIENTE), branch_id (to assign branch), avatar_url and status',
      }),
      ApiResponse({
        status: 201,
        description: 'User created successfully',
        schema: {
          example: {
            id: 1,
            auth_user_id: '123e4567-e89b-12d3-a456-426614174000',
            email: 'usuario@ejemplo.com',
            full_name: 'Juan Pérez',
            avatar_url: null,
            status: 'ACTIVE',
            last_login: null,
            created_at: '2024-01-01T00:00:00.000Z',
            role: {
              id: 1,
              name: 'ASESOR',
              permissions: {},
            },
            branch: {
              id: 1,
              name: 'Quito Norte',
              city: 'Quito',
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

  static findAll() {
    return applyDecorators(
      ApiUsersTag(),
      ApiBearerAuth(),
      ApiOperation({
        summary: 'Get users list',
        description: 'Gets a paginated list of users with optional filters',
      }),
      ApiQuery({ name: 'email', required: false, type: String }),
      ApiQuery({ name: 'fullName', required: false, type: String }),
      ApiQuery({
        name: 'role',
        required: false,
        type: String,
        description: 'Filter by role name',
        enum: ['ADMIN', 'ASESOR', 'CLIENTE'],
        example: 'ADMIN',
      }),
      ApiQuery({
        name: 'branch_id',
        required: false,
        type: Number,
        description: 'Filter by branch ID',
        example: 1,
      }),
      ApiQuery({
        name: 'status',
        required: false,
        type: String,
        description: 'Filter by status',
        enum: ['ACTIVE', 'INACTIVE'],
        example: 'ACTIVE',
      }),
      ApiQuery({ name: 'page', required: false, type: Number, example: 1 }),
      ApiQuery({ name: 'limit', required: false, type: Number, example: 10 }),
      ApiResponse({
        status: 200,
        description: 'Users list retrieved successfully',
        schema: {
          example: {
            users: [
              {
                id: 1,
                auth_user_id: '123e4567-e89b-12d3-a456-426614174000',
                email: 'usuario@ejemplo.com',
                full_name: 'Juan Pérez',
                avatar_url: null,
                status: 'ACTIVE',
                last_login: '2024-01-15T10:00:00.000Z',
                created_at: '2024-01-01T00:00:00.000Z',
                role: {
                  id: 1,
                  name: 'ASESOR',
                  permissions: {},
                },
                branch: {
                  id: 1,
                  name: 'Quito Norte',
                  city: 'Quito',
                },
              },
            ],
            total: 1,
            page: 1,
            limit: 10,
            totalPages: 1,
          },
        },
      }),
      ApiResponse({
        status: 401,
        description: 'Unauthorized',
      }),
    );
  }

  static findOne() {
    return applyDecorators(
      ApiUsersTag(),
      ApiBearerAuth(),
      ApiOperation({
        summary: 'Get user by ID',
        description: 'Gets information about a specific user',
      }),
      ApiParam({ name: 'id', type: String, description: 'User ID' }),
      ApiResponse({
        status: 200,
        description: 'User found',
        schema: {
          example: {
            id: 1,
            auth_user_id: '123e4567-e89b-12d3-a456-426614174000',
            email: 'usuario@ejemplo.com',
            full_name: 'Juan Pérez',
            avatar_url: null,
            status: 'ACTIVE',
            last_login: '2024-01-15T10:00:00.000Z',
            created_at: '2024-01-01T00:00:00.000Z',
            role: {
              id: 1,
              name: 'ASESOR',
              permissions: {},
            },
            branch: {
              id: 1,
              name: 'Quito Norte',
              city: 'Quito',
            },
          },
        },
      }),
      ApiResponse({
        status: 404,
        description: 'User not found',
      }),
      ApiResponse({
        status: 401,
        description: 'Unauthorized',
      }),
    );
  }

  static findMe() {
    return applyDecorators(
      ApiUsersTag(),
      ApiBearerAuth(),
      ApiOperation({
        summary: 'Get my profile',
        description: 'Gets information about the authenticated user',
      }),
      ApiResponse({
        status: 200,
        description: 'User profile',
        schema: {
          example: {
            id: 1,
            auth_user_id: '123e4567-e89b-12d3-a456-426614174000',
            email: 'usuario@ejemplo.com',
            full_name: 'Juan Pérez',
            avatar_url: null,
            status: 'ACTIVE',
            last_login: '2024-01-15T10:00:00.000Z',
            created_at: '2024-01-01T00:00:00.000Z',
            role: {
              id: 1,
              name: 'ASESOR',
              permissions: {},
            },
            branch: {
              id: 1,
              name: 'Quito Norte',
              city: 'Quito',
            },
          },
        },
      }),
      ApiResponse({
        status: 401,
        description: 'Unauthorized',
      }),
    );
  }

  static update() {
    return applyDecorators(
      ApiUsersTag(),
      ApiBearerAuth(),
      ApiOperation({
        summary: 'Update user',
        description:
          'Updates user information. You can update the role (role), branch (branch_id), email, name, avatar and status.',
      }),
      ApiParam({ name: 'id', type: String, description: 'User ID' }),
      ApiBody({
        type: UpdateUserDto,
        description:
          'All fields are optional. You can update: email, full_name, role (to change the role), branch_id (to change the branch), avatar_url, status',
      }),
      ApiResponse({
        status: 200,
        description: 'User updated successfully',
        schema: {
          example: {
            id: 1,
            auth_user_id: '123e4567-e89b-12d3-a456-426614174000',
            email: 'usuario@ejemplo.com',
            full_name: 'Juan Pérez Updated',
            avatar_url: null,
            status: 'ACTIVE',
            last_login: '2024-01-15T10:00:00.000Z',
            created_at: '2024-01-01T00:00:00.000Z',
            role: {
              id: 2,
              name: 'ADMIN',
              permissions: {},
            },
            branch: {
              id: 1,
              name: 'Quito Norte',
              city: 'Quito',
            },
          },
        },
      }),
      ApiResponse({
        status: 404,
        description: 'User not found',
      }),
      ApiResponse({
        status: 401,
        description: 'Unauthorized',
      }),
      ApiResponse({
        status: 400,
        description: 'Invalid input data',
      }),
    );
  }

  static updateAvatar() {
    return applyDecorators(
      ApiUsersTag(),
      ApiBearerAuth(),
      ApiOperation({
        summary: 'Update user avatar',
        description: 'Updates the avatar URL of a user',
      }),
      ApiParam({ name: 'id', type: String, description: 'User ID' }),
      ApiBody({ type: UpdateAvatarDto }),
      ApiResponse({
        status: 200,
        description: 'Avatar updated successfully',
        schema: {
          example: {
            id: 1,
            auth_user_id: '123e4567-e89b-12d3-a456-426614174000',
            email: 'usuario@ejemplo.com',
            full_name: 'Juan Pérez',
            avatar_url: 'https://ejemplo.com/avatar.jpg',
            status: 'ACTIVE',
            last_login: '2024-01-15T10:00:00.000Z',
            created_at: '2024-01-01T00:00:00.000Z',
            role: {
              id: 1,
              name: 'ASESOR',
              permissions: {},
            },
            branch: {
              id: 1,
              name: 'Quito Norte',
              city: 'Quito',
            },
          },
        },
      }),
      ApiResponse({
        status: 404,
        description: 'User not found',
      }),
      ApiResponse({
        status: 401,
        description: 'Unauthorized',
      }),
      ApiResponse({
        status: 400,
        description: 'Invalid URL',
      }),
    );
  }

  static remove() {
    return applyDecorators(
      ApiUsersTag(),
      ApiBearerAuth(),
      ApiOperation({
        summary: 'Delete user',
        description: 'Deletes a user from the system',
      }),
      ApiParam({ name: 'id', type: String, description: 'User ID' }),
      ApiResponse({
        status: 204,
        description: 'User deleted successfully',
      }),
      ApiResponse({
        status: 404,
        description: 'User not found',
      }),
      ApiResponse({
        status: 401,
        description: 'Unauthorized',
      }),
    );
  }

  static logout() {
    return applyDecorators(
      ApiUsersTag(),
      ApiBearerAuth(),
      ApiOperation({
        summary: 'Logout user',
        description: 'Logs out the current user from all devices',
      }),
      ApiResponse({
        status: 200,
        description: 'Logout successful',
        schema: {
          example: {
            message: 'Sesión cerrada exitosamente',
          },
        },
      }),
      ApiResponse({
        status: 401,
        description: 'Unauthorized',
      }),
    );
  }

  static changePassword() {
    return applyDecorators(
      ApiUsersTag(),
      ApiBearerAuth(),
      ApiOperation({
        summary: 'Change password',
        description: 'Allows the user to change their current password',
      }),
      ApiBody({
        schema: {
          type: 'object',
          properties: {
            currentPassword: { type: 'string', example: 'currentPass123' },
            newPassword: { type: 'string', example: 'newPass456' },
          },
          required: ['currentPassword', 'newPassword'],
        },
      }),
      ApiResponse({
        status: 200,
        description: 'Password changed successfully',
        schema: {
          example: {
            message: 'Contraseña actualizada exitosamente',
          },
        },
      }),
      ApiResponse({
        status: 400,
        description: 'Invalid current password or error',
      }),
      ApiResponse({
        status: 401,
        description: 'Unauthorized',
      }),
    );
  }
}
