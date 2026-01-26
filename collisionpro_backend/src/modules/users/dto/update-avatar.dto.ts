import { IsString, IsUrl, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateAvatarDto {
  @ApiProperty({
    description: 'URL del avatar del usuario',
    example: 'https://ejemplo.com/avatar.jpg',
    maxLength: 500,
  })
  @IsString()
  @IsUrl({}, { message: 'La URL del avatar debe ser válida' })
  @MaxLength(500, { message: 'La URL no puede exceder 500 caracteres' })
  avatarUrl: string;
}

