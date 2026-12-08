
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import type { CreateTaskDto } from "./dto/create-task.dto";
import type { UpdateTaskDto } from "./dto/update-task.dto";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createTaskDto: CreateTaskDto) {
    const title = createTaskDto.title.trim();
    const course = createTaskDto.course.trim();

    await this.ensureUnique(title, course);

    return this.prisma.task.create({
      data: {
        title,
        course,
        deadline: createTaskDto.deadline,
        priority: createTaskDto.priority,
        status: createTaskDto.status ?? "Belum dikerjakan",
      },
    });
  }

  async findAll() {
    return this.prisma.task.findMany({
      orderBy: {
        id: "asc",
      },
    });
  }

  async findOne(id: number) {
    const task = await this.prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      throw new NotFoundException(
        `Tugas dengan ID ${id} tidak ditemukan.`,
      );
    }

    return task;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto) {
    const existingTask = await this.findOne(id);

    const title =
      updateTaskDto.title?.trim() ?? existingTask.title;

    const course =
      updateTaskDto.course?.trim() ?? existingTask.course;

    await this.ensureUnique(title, course, id);

    return this.prisma.task.update({
      where: { id },
      data: {
        title,
        course,
        deadline: updateTaskDto.deadline ?? existingTask.deadline,
        priority: updateTaskDto.priority ?? existingTask.priority,
        status: updateTaskDto.status ?? existingTask.status,
      },
    });
  }

  async remove(id: number) {
    const task = await this.findOne(id);

    await this.prisma.task.delete({
      where: { id },
    });

    return {
      message: `Tugas "${task.title}" berhasil dihapus.`,
      deletedTask: task,
    };
  }

  private async ensureUnique(
    title: string,
    course: string,
    excludedId?: number,
  ): Promise<void> {
    const duplicate = await this.prisma.task.findFirst({
      where: {
        title: {
          equals: title,
          mode: "insensitive",
        },
        course: {
          equals: course,
          mode: "insensitive",
        },
        ...(excludedId !== undefined
          ? { id: { not: excludedId } }
          : {}),
      },
      select: {
        id: true,
      },
    });

    if (duplicate) {
      throw new ConflictException(
        "Tugas dengan judul dan mata kuliah tersebut sudah terdaftar.",
      );
    }
  }
}
