import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getMetrics(dateRange?: { start: Date; end: Date }) {
    const startDate = dateRange?.start || new Date(new Date().setDate(1));
    const endDate = dateRange?.end || new Date();

    // Vehículos en taller
    const vehiclesInShop = await this.prisma.vehicles.count({
      where: {
        global_status: 'IN_SHOP',
      },
    });

    // Proformas pendientes
    const pendingEstimates = await this.prisma.estimates.count({
      where: {
        status: {
          in: ['DRAFT', 'SENT'],
        },
      },
    });

    // Órdenes activas
    const activeWorkOrders = await this.prisma.work_orders.count({
      where: {
        status: {
          in: ['OPEN', 'IN_PROGRESS'],
        },
      },
    });

    // Facturación del mes
    const monthlyBilling = await this.prisma.invoices.aggregate({
      where: {
        issue_date: {
          gte: startDate,
          lte: endDate,
        },
      },
      _sum: {
        total_charged_amount: true,
      },
    });

    return {
      vehiclesInShop,
      pendingEstimates,
      activeWorkOrders,
      monthlyBilling: monthlyBilling._sum.total_charged_amount || 0,
    };
  }

  async getVehiclesByStatus() {
    const statusCounts = await this.prisma.vehicles.groupBy({
      by: ['global_status'],
      _count: {
        id: true,
      },
    });

    return statusCounts.map((item) => ({
      status: item.global_status,
      count: item._count.id,
    }));
  }

  async getRevenueTrend(days: number = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const invoices = await this.prisma.invoices.findMany({
      where: {
        issue_date: {
          gte: startDate,
        },
      },
      select: {
        issue_date: true,
        total_charged_amount: true,
      },
      orderBy: {
        issue_date: 'asc',
      },
    });

    // Agrupar por día
    const dailyRevenue = invoices.reduce((acc, invoice) => {
      const date = invoice.issue_date
        ? new Date(invoice.issue_date).toISOString().split('T')[0]
        : 'unknown';
      if (!acc[date]) {
        acc[date] = 0;
      }
      acc[date] += Number(invoice.total_charged_amount || 0);
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(dailyRevenue).map(([date, amount]) => ({
      date,
      amount,
    }));
  }

  async getRecentVehicles(limit: number = 10) {
    return this.prisma.vehicles.findMany({
      take: limit,
      orderBy: {
        entry_date: 'desc',
      },
      include: {
        clients: {
          select: {
            full_name: true,
          },
        },
        branches: {
          select: {
            name: true,
          },
        },
      },
    });
  }
}

