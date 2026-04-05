import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RecordsService } from './records.service';
import { CreateRecordDto } from './dto/create-record.dto';
import { UpdateRecordDto } from './dto/update-record.dto';
import { RolesGuard } from 'src/roles/roles.guard';
import { Roles } from 'src/roles/roles.decorator';

@ApiTags('records')
@Controller('records')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class RecordsController {
  constructor(private readonly recordsService: RecordsService) {}

  @Post()
  @Roles('admin')
  create(@Body() createRecordDto: CreateRecordDto, @Req() req) {
    return this.recordsService.create(createRecordDto, req.user.userId);
  }

  @Get()
  @Roles('admin', 'analyst', 'viewer')
  findAll(@Query() query) {
    return this.recordsService.findAll(query);
  }

  @Get(':id')
  @Roles('admin', 'analyst', 'viewer')
  findOne(@Param('id') id: string) {
    return this.recordsService.findOne(+id);
  }

  @Patch(':id')
  @Roles('admin')
  update(@Param('id') id: string, @Body() updateRecordDto: UpdateRecordDto) {
    return this.recordsService.update(+id, updateRecordDto);
  }

  @Delete(':id')
  @Roles('admin')
  remove(@Param('id') id: string) {
    return this.recordsService.remove(+id);
  }
}
