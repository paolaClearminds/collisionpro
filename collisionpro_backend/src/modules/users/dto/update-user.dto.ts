import {
  IsString,
  IsEmail,
  IsOptional,
  IsNumber,
  MinLength,
  MaxLength,
  IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiPropertyOptional({
    description: 'User email address',
    example: 'usuario@ejemplo.com',
    format: 'email',
  })
  @IsEmail({}, { message: 'El correo electrónico debe ser válido' })
  @IsString()
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({
    description: 'User full name',
    example: 'Juan Pérez',
    minLength: 2,
    maxLength: 100,
  })
  @IsString()
  @IsOptional()
  @MinLength(2, { message: 'El nombre debe tener al menos 2 caracteres' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  full_name?: string;

  @ApiPropertyOptional({
    description: 'User role name. Available roles: ADMIN, ASESOR, CLIENTE',
    example: 'ASESOR',
    enum: ['ADMIN', 'ASESOR', 'CLIENTE'],
  })
  @IsEnum(['ADMIN', 'ASESOR', 'CLIENTE'], {
    message: 'Role must be one of: ADMIN, ASESOR, CLIENTE',
  })
  @IsOptional()
  role?: string;

  @ApiPropertyOptional({
    description: 'User branch ID',
    example: 1,
  })
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  branch_id?: number;

  @ApiPropertyOptional({
    description: 'User avatar URL',
    example: 'https://ejemplo.com/avatar.jpg',
  })
  @IsString()
  @IsOptional()
  avatar_url?: string;

  @ApiPropertyOptional({
    description: 'User status',
    example: 'ACTIVE',
    enum: ['ACTIVE', 'INACTIVE'],
  })
  @IsString()
  @IsOptional()
  status?: string;
}

