import {
  IsString,
  IsEmail,
  IsOptional,
  IsDate,
  IsUUID,
  IsBoolean,
  MinLength,
  MaxLength,
} from 'class-validator';

export class User {
  @IsUUID()
  id: string;

  @IsEmail()
  @IsString()
  email: string;

  @IsString()
  @IsOptional()
  @MinLength(2)
  @MaxLength(100)
  fullName?: string;

  @IsString()
  @IsOptional()
  @MaxLength(500)
  avatarUrl?: string;

  @IsBoolean()
  @IsOptional()
  emailVerified?: boolean;

  @IsDate()
  @IsOptional()
  createdAt?: Date;

  @IsDate()
  @IsOptional()
  updatedAt?: Date;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  role?: string;
}

