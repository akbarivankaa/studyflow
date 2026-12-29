
import {
  Body,
  Controller,
  Post,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ParseTaskDto } from './dto/parse-task.dto';
import { AiService } from './ai.service';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('parse-task')
  parseTask(@Body() dto: ParseTaskDto) {
    return this.aiService.parseTask(dto.description);
  }
}
