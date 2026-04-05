import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getSummary() {
    const income = await this.prisma.record.aggregate({
      where: { type: 'income' },
      _sum: { amount: true },
    });

    const expense = await this.prisma.record.aggregate({
      where: { type: 'expense' },
      _sum: { amount: true },
    });

    const categoryTotals = await this.prisma.record.groupBy({
      by: ['category'],
      _sum: { amount: true },
      orderBy: { _sum: { amount: 'desc' } },
    });

    const recentActivity = await this.prisma.record.findMany({
      orderBy: { date: 'desc' },
      take: 5,
    });

    return {
      totalIncome: income._sum.amount || 0,
      totalExpense: expense._sum.amount || 0,
      netBalance: (income._sum.amount || 0) - (expense._sum.amount || 0),
      categoryTotals: categoryTotals.map((item) => ({
        category: item.category,
        total: item._sum.amount || 0,
      })),
      recentActivity,
    };
  }
}
