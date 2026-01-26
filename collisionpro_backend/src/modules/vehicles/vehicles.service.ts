import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { FilterVehicleDto } from './dto/filter-vehicle.dto';

@Injectable()
export class VehiclesService {
  constructor(private prisma: PrismaService) {}

  async create(createVehicleDto: CreateVehicleDto) {
    // Verificar que la placa no exista
    const existing = await this.prisma.vehicles.findFirst({
      where: {
        license_plate: createVehicleDto.license_plate,
      },
    });

    if (existing) {
      throw new ConflictException('Ya existe un vehículo con esta placa');
    }

    return this.prisma.vehicles.create({
      data: {
        ...createVehicleDto,
        entry_date: createVehicleDto.entry_date
          ? new Date(createVehicleDto.entry_date)
          : new Date(),
        estimated_delivery_date: createVehicleDto.estimated_delivery_date
          ? new Date(createVehicleDto.estimated_delivery_date)
          : null,
      },
      include: {
        clients: true,
        branches: true,
        insurance_companies: true,
        kanban_stages: true,
      },
    });
  }

  async findAll(filterVehicleDto: FilterVehicleDto) {
    const { search, status, branch_id, page = 1, limit = 10 } = filterVehicleDto;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (status) {
      where.global_status = status;
    }

    if (branch_id) {
      where.branch_id = branch_id;
    }

    if (search) {
      where.OR = [
        { license_plate: { contains: search, mode: 'insensitive' } },
        { clients: { full_name: { contains: search, mode: 'insensitive' } } },
        {
          insurance_companies: {
            name: { contains: search, mode: 'insensitive' },
          },
        },
      ];
    }

    const [vehicles, total] = await Promise.all([
      this.prisma.vehicles.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          entry_date: 'desc',
        },
        include: {
          clients: {
            select: {
              id: true,
              full_name: true,
              phone: true,
            },
          },
          branches: {
            select: {
              id: true,
              name: true,
            },
          },
          insurance_companies: {
            select: {
              id: true,
              name: true,
              broker_name: true,
            },
          },
          kanban_stages: {
            select: {
              id: true,
              name: true,
              color_hex: true,
            },
          },
        },
      }),
      this.prisma.vehicles.count({ where }),
    ]);

    return {
      vehicles,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: number) {
    const vehicle = await this.prisma.vehicles.findUnique({
      where: { id: BigInt(id) },
      include: {
        clients: true,
        branches: true,
        insurance_companies: true,
        kanban_stages: true,
        estimates: {
          include: {
            estimate_items: true,
          },
        },
        work_orders: {
          include: {
            work_order_items: true,
          },
        },
        expenses: true,
        media_files: true,
        vehicle_inspections: true,
      },
    });

    if (!vehicle) {
      throw new NotFoundException('Vehículo no encontrado');
    }

    return vehicle;
  }

  async update(id: number, updateVehicleDto: UpdateVehicleDto) {
    const vehicle = await this.findOne(id);

    // Si se actualiza la placa, verificar que no exista otra con esa placa
    if (
      updateVehicleDto.license_plate &&
      updateVehicleDto.license_plate !== vehicle.license_plate
    ) {
      const existing = await this.prisma.vehicles.findFirst({
        where: {
          license_plate: updateVehicleDto.license_plate,
          id: { not: BigInt(id) },
        },
      });

      if (existing) {
        throw new ConflictException('Ya existe otro vehículo con esta placa');
      }
    }

    const updateData: any = { ...updateVehicleDto };

    if (updateVehicleDto.entry_date) {
      updateData.entry_date = new Date(updateVehicleDto.entry_date);
    }

    if (updateVehicleDto.estimated_delivery_date) {
      updateData.estimated_delivery_date = new Date(
        updateVehicleDto.estimated_delivery_date,
      );
    }

    return this.prisma.vehicles.update({
      where: { id: BigInt(id) },
      data: updateData,
      include: {
        clients: true,
        branches: true,
        insurance_companies: true,
        kanban_stages: true,
      },
    });
  }

  async remove(id: number) {
    const vehicle = await this.findOne(id);

    await this.prisma.vehicles.delete({
      where: { id: BigInt(id) },
    });

    return { message: 'Vehículo eliminado exitosamente' };
  }

  async updateKanbanStage(vehicleId: number, stageId: number) {
    const vehicle = await this.findOne(vehicleId);

    return this.prisma.vehicles.update({
      where: { id: BigInt(vehicleId) },
      data: {
        kanban_stage_id: BigInt(stageId),
      },
      include: {
        kanban_stages: true,
      },
    });
  }
}

