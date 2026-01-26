import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';

@ApiTags('Dashboard')
@Controller('dashboard')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('metrics')
  @ApiOperation({ summary: 'Obtener métricas del dashboard' })
  @ApiQuery({ name: 'startDate', required: false, type: String })
  @ApiQuery({ name: 'endDate', required: false, type: String })
  @ApiResponse({ status: 200, description: 'Métricas obtenidas exitosamente' })
  async getMetrics(
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const dateRange = startDate && endDate
      ? { start: new Date(startDate), end: new Date(endDate) }
      : undefined;

    return this.dashboardService.getMetrics(dateRange);
  }

  @Get('vehicles-by-status')
  @ApiOperation({ summary: 'Obtener vehículos por estado' })
  @ApiResponse({ status: 200, description: 'Datos obtenidos exitosamente' })
  async getVehiclesByStatus() {
    return this.dashboardService.getVehiclesByStatus();
  }

  @Get('revenue-trend')
  @ApiOperation({ summary: 'Obtener tendencia de ingresos' })
  @ApiQuery({ name: 'days', required: false, type: Number, example: 30 })
  @ApiResponse({ status: 200, description: 'Tendencia obtenida exitosamente' })
  async getRevenueTrend(@Query('days') days?: string) {
    return this.dashboardService.getRevenueTrend(days ? parseInt(days) : 30);
  }

  @Get('recent-vehicles')
  @ApiOperation({ summary: 'Obtener vehículos recientes' })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({ status: 200, description: 'Vehículos obtenidos exitosamente' })
  async getRecentVehicles(@Query('limit') limit?: string) {
    return this.dashboardService.getRecentVehicles(limit ? parseInt(limit) : 10);
  }
}

