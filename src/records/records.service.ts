import { Injectable } from '@nestjs/common';
import { CreateRecordDto } from './dto/create-record.dto';
import { UpdateRecordDto } from './dto/update-record.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class RecordsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createRecordDto: CreateRecordDto, userId: string) {
    return this.prisma.record.create({
      data: {
        amount: createRecordDto.amount,
        type: createRecordDto.type,
        category: createRecordDto.category,
        date: new Date(createRecordDto.date),
        note: createRecordDto.note,
        user: {
          connect: { id: userId },
        },
      },
    });
  }

  async findAll(query: any) {
    return this.prisma.record.findMany({
      where: {
        type: query.type,
        category: query.category,
        date: {
          gte: query.startDate ? new Date(query.startDate) : undefined,
          lte: query.endDate ? new Date(query.endDate) : undefined,
        },
      },
      orderBy: { date: 'desc' },
    });
  }

  async findOne(id: number) {
    return this.prisma.record.findUnique({ where: { id } });
  }

  async update(id: number, updateRecordDto: UpdateRecordDto) {
    return this.prisma.record.update({
      where: { id },
      data: {
        ...updateRecordDto,
        date: updateRecordDto.date ? new Date(updateRecordDto.date) : undefined,
      },
    });
  }

  async remove(id: number) {
    return this.prisma.record.delete({ where: { id } });
  }
}
