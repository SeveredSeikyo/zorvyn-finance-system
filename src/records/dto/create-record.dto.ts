import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { RecordType } from '@prisma/client';

export class CreateRecordDto {
  @ApiProperty({ example: 1200.5 })
  @IsNumber()
  amount: number;

  @ApiProperty({ example: RecordType.income, enum: RecordType })
  @IsEnum(RecordType)
  type: RecordType;

  @ApiProperty({ example: 'Salary' })
  @IsString()
  category: string;

  @ApiProperty({ example: '2026-04-06T00:00:00.000Z' })
  @IsDateString()
  date: string;

  @ApiPropertyOptional({ example: 'Monthly recurring salary' })
  @IsOptional()
  @IsString()
  note?: string;
}
