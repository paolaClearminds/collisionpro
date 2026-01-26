import {
  IsOptional,
  IsString,
  IsEmail,
  IsInt,
  Min,
  Max,
  IsNumber,
  IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FilterUserDto {
  @ApiPropertyOptional({
    description: 'Search by email',
    example: 'usuario@ejemplo.com',
  })
  @IsEmail()
  @IsString()
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({
    description: 'Search by full name',
    example: 'Juan Pérez',
  })
  @IsString()
  @IsOptional()
  fullName?: string;

  @ApiPropertyOptional({
    description: 'Filter by role name',
    example: 'ADMIN',
    enum: ['ADMIN', 'ASESOR', 'CLIENTE'],
  })
  @IsEnum(['ADMIN', 'ASESOR', 'CLIENTE'], {
    message: 'Role must be one of: ADMIN, ASESOR, CLIENTE',
  })
  @IsOptional()
  role?: string;

  @ApiPropertyOptional({
    description: 'Filter by branch ID',
    example: 1,
    type: Number,
  })
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  branch_id?: number;

  @ApiPropertyOptional({
    description: 'Filter by status',
    example: 'ACTIVE',
    enum: ['ACTIVE', 'INACTIVE'],
  })
  @IsString()
  @IsOptional()
  status?: string;

  @ApiPropertyOptional({
    description: 'Page number for pagination',
    example: 1,
    minimum: 1,
    default: 1,
  })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({
    description: 'Number of items per page',
    example: 10,
    minimum: 1,
    maximum: 100,
    default: 10,
  })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  limit?: number = 10;
}

