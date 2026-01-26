import {
  IsString,
  IsEmail,
  IsOptional,
  IsNumber,
  MinLength,
  MaxLength,
  Matches,
  IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    description: 'User email address',
    example: 'usuario@ejemplo.com',
    format: 'email',
  })
  @IsEmail({}, { message: 'El correo electrónico debe ser válido' })
  @IsString()
  email: string;

  @ApiProperty({
    description: 'User password',
    example: 'Password123!',
    minLength: 8,
  })
  @IsString()
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
    {
      message:
        'La contraseña debe contener al menos una mayúscula, una minúscula, un número y un carácter especial',
    },
  )
  password: string;

  @ApiProperty({
    description: 'User full name',
    example: 'Juan Pérez',
    minLength: 2,
    maxLength: 100,
  })
  @IsString()
  @MinLength(2, { message: 'El nombre debe tener al menos 2 caracteres' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  full_name: string;

  @ApiPropertyOptional({
    description: 'User role name. Available roles: ADMIN, ASESOR, CLIENTE',
    example: 'ADMIN',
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
    default: 'ACTIVE',
  })
  @IsString()
  @IsOptional()
  status?: string;
}

