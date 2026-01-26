import {
  IsString,
  IsOptional,
  IsInt,
  IsDateString,
  IsNumber,
  MinLength,
  MaxLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateVehicleDto {
  @ApiProperty({
    description: 'Placa del vehículo',
    example: 'ABC-1234',
    minLength: 3,
    maxLength: 20,
  })
  @IsString()
  @MinLength(3)
  @MaxLength(20)
  license_plate: string;

  @ApiPropertyOptional({
    description: 'Marca del vehículo',
    example: 'Toyota',
    maxLength: 50,
  })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  brand?: string;

  @ApiPropertyOptional({
    description: 'Modelo del vehículo',
    example: 'Corolla',
    maxLength: 50,
  })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  model?: string;

  @ApiPropertyOptional({
    description: 'Año del vehículo',
    example: 2020,
  })
  @IsInt()
  @IsOptional()
  year?: number;

  @ApiPropertyOptional({
    description: 'Color del vehículo',
    example: 'Blanco',
    maxLength: 30,
  })
  @IsString()
  @IsOptional()
  @MaxLength(30)
  color?: string;

  @ApiPropertyOptional({
    description: 'VIN del vehículo',
    example: '1HGBH41JXMN109186',
    maxLength: 50,
  })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  vin?: string;

  @ApiPropertyOptional({
    description: 'Kilometraje del vehículo',
    example: 50000,
  })
  @IsInt()
  @IsOptional()
  mileage?: number;

  @ApiPropertyOptional({
    description: 'Descripción de daños',
    example: 'Daños en parachoques delantero y guardafango izquierdo',
  })
  @IsString()
  @IsOptional()
  damage_description?: string;

  @ApiPropertyOptional({
    description: 'ID de la sucursal',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  branch_id?: number;

  @ApiPropertyOptional({
    description: 'ID del cliente',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  client_id?: number;

  @ApiPropertyOptional({
    description: 'ID de la compañía de seguros',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  insurance_id?: number;

  @ApiPropertyOptional({
    description: 'ID de la etapa del kanban',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  kanban_stage_id?: number;

  @ApiPropertyOptional({
    description: 'Fecha de ingreso',
    example: '2024-01-15T10:00:00Z',
  })
  @IsDateString()
  @IsOptional()
  entry_date?: string;

  @ApiPropertyOptional({
    description: 'Fecha estimada de entrega',
    example: '2024-02-15',
  })
  @IsDateString()
  @IsOptional()
  estimated_delivery_date?: string;

  @ApiPropertyOptional({
    description: 'Estado global del vehículo',
    example: 'IN_SHOP',
    enum: ['IN_SHOP', 'IN_PROGRESS', 'READY', 'DELIVERED'],
  })
  @IsString()
  @IsOptional()
  global_status?: string;
}

